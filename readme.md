# SplitMate — Campus Expense Splitting System

SplitMate is a group expense and settlement app for campus life. Students can create or discover groups, record shared expenses, assign each member’s share, see who owes whom, and record settlement payments with optional receipt images.

The repository contains a Django REST API and a Next.js frontend. This README is the project map: it covers the app structure, data model, database features, API flow, setup, and the design and learning materials included with the project.

## Product screenshots

| Dashboard | Group expenses |
| --- | --- |
| ![SplitMate dashboard](screenshots/dashboard.png) | ![Group expense list](screenshots/expense-list.png) |

| Add an expense | Settle up |
| --- | --- |
| ![Add an expense](screenshots/adding-expense.png) | ![Settlement screen](screenshots/settlement.png) |

<details>
<summary>View the rest of the screenshots</summary>

![Home](screenshots/home.png)

![Group details](screenshots/group.png)

![Transactions](screenshots/transaction.png)

![Profile](screenshots/profile.png)
</details>

## Main features

- Register and sign in with JWT access and refresh tokens.
- Create groups, discover groups, join a group, and manage members.
- Record expenses with a payer, category, amount, receipt, and per-member splits.
- View group balances and suggested settle-up transactions.
- Create settlements and record payments, including payment receipt images.
- Browse the API schema and interactive Swagger documentation.

## Technology

| Area | Stack |
| --- | --- |
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS |
| Backend | Python 3.13+, Django 6, Django REST Framework |
| Database | PostgreSQL (`campus_expense_db` in the current local settings) |
| Authentication | Simple JWT |
| API documentation | drf-spectacular / Swagger UI |
| Python dependency management | `uv` |
| Frontend dependency management | `pnpm` |

## How the parts fit together

```mermaid
flowchart LR
  Browser[Next.js UI<br/>project_v2] -->|JSON / multipart + JWT| API[Django REST API<br/>backend/core]
  API --> Serializers[Serializers<br/>validate and shape data]
  Serializers --> Models[Django models / ORM]
  Models --> DB[(PostgreSQL<br/>campus_expense_db)]
  API --> SQL[Balance SQL + settle-up logic]
  SQL --> DB
  API --> Media[Receipt files<br/>backend/media]
```

The Next.js screens call typed functions in `project_v2/lib/api.ts`. The client sends requests to `http://localhost:8000/api`, includes the JWT bearer token for protected routes, and uses multipart form data when uploading a receipt. Django routes requests through `backend/campus_expense/urls.py` into `backend/core/urls.py`; viewsets and API views apply access rules, serializers validate input and convert it to model data, and Django’s ORM writes the records to PostgreSQL. The balance endpoint also uses a parameterized SQL query for its grouped totals. In development, uploaded receipt files are served from Django’s media directory.

## Database design

The application’s domain tables are connected to Django’s built-in `auth_user` table. A group can have many users through `group_members`; an expense belongs to one group and has one payer; its `expense_splits` rows assign amounts to users. Settlements describe transfers between two users, and payments record money paid toward a settlement.

```mermaid
erDiagram
  AUTH_USER ||--o{ GROUPS : creates
  GROUPS ||--o{ GROUP_MEMBERS : contains
  AUTH_USER ||--o{ GROUP_MEMBERS : joins
  GROUPS ||--o{ EXPENSES : records
  AUTH_USER ||--o{ EXPENSES : pays
  EXPENSES ||--o{ EXPENSE_SPLITS : allocates
  AUTH_USER ||--o{ EXPENSE_SPLITS : owes
  GROUPS ||--o{ SETTLEMENTS : settles
  AUTH_USER ||--o{ SETTLEMENTS : sends
  AUTH_USER ||--o{ SETTLEMENTS : receives
  SETTLEMENTS ||--o{ PAYMENTS : has

  AUTH_USER {
    bigint id PK
    string username
    string email
  }
  GROUPS {
    bigint id PK
    string group_name
    text description
    bigint created_by_id FK
    datetime created_at
  }
  GROUP_MEMBERS {
    bigint id PK
    bigint group_id FK
    bigint user_id FK
    string role
    datetime joined_at
  }
  EXPENSES {
    bigint id PK
    bigint group_id FK
    bigint paid_by_id FK
    decimal total_amount
    string description
    string category
    date expense_date
    string receipt_image
  }
  EXPENSE_SPLITS {
    bigint id PK
    bigint expense_id FK
    bigint user_id FK
    decimal owed_amount
  }
  SETTLEMENTS {
    bigint id PK
    bigint group_id FK
    bigint from_user_id FK
    bigint to_user_id FK
    decimal amount
    string status
    datetime created_at
  }
  PAYMENTS {
    bigint id PK
    bigint settlement_id FK
    decimal amount_paid
    string payment_method
    string transaction_reference
    string receipt_image
    datetime payment_date
  }
```

### Tables and relationships

| Table | Purpose | Important relationships / constraints |
| --- | --- | --- |
| `auth_user` | Django user accounts | Referenced by group creator, members, payers, split owners, and settlement participants. |
| `groups` | Shared expense groups | `created_by` can become null if its user is deleted. |
| `group_members` | User membership and role in a group | Unique `(group_id, user_id)` prevents duplicate membership; role is `admin` or `member`. |
| `expenses` | Expense header and payer | Belongs to a group and a paying user; amount is stored as a two-decimal `DecimalField`. Receipt files are optional. |
| `expense_splits` | Each user’s share of an expense | Belongs to an expense and a user; stores each share as a two-decimal amount. |
| `settlements` | A proposed or recorded transfer between group members | Links a group, a sender (`from_user`), and a recipient (`to_user`); status defaults to `pending`. |
| `payments` | Payment entries for a settlement | Stores paid amount, date, method, optional reference, and optional receipt. |

The Django models set explicit table names for the project tables. Foreign keys generally cascade on deletion, so deleting a group or expense also removes its dependent membership or split rows. The group creator reference uses `SET_NULL` so the group can remain if the creator account is deleted.

### Important database-side work

- **Migrations are the schema history.** Start with `backend/core/migrations/0001_initial.py`; later migrations add the PostgreSQL trigger, the `expense_summary` view, creator membership backfill, and receipt image fields.
- **`trg_check_split_sum` trigger.** A PostgreSQL `RunSQL` migration installs a PL/pgSQL trigger on `expense_splits`. It rejects inserts where the accumulated split amount exceeds the expense total. It is a database-side guard against over-allocation.
- **Exact split validation in the API.** `ExpenseSerializer` checks that shares total exactly to the expense amount, that each split user is a group member, and that a user appears only once. The trigger by itself only checks the “not greater than total” condition; it does not require equality.
- **Atomic expense creation.** The serializer creates the expense and all its split rows inside `transaction.atomic()`. If a split insert fails, the expense write is rolled back too.
- **`expense_summary` view.** A migration creates a read-oriented SQL view joining `expenses` to `groups`, with expense details and the group name.
- **Balances and settlement suggestions.** `GroupBalanceView` calculates each member’s paid, owed, sent, and received totals with SQL. `SettleUpView` passes the resulting net balances to `simplify_debts()` to suggest a compact set of transfers.
- **Membership and uniqueness rules.** The group-membership unique constraint is backed by the database. The API also checks roles and membership when listing data or adding expenses, members, settlements, and payments.
- **Receipt storage.** The database stores the file path. Expense receipts go under `backend/media/expense_receipts/`; payment receipts go under `backend/media/payment_receipts/`. The serializer accepts JPG, PNG, or WebP images up to 10 MB.

### Useful data rules to know

1. New group creators are added to their group as an `admin` in the same transaction as group creation.
2. An expense payer and all users receiving a split must belong to that expense’s group.
3. Expense split shares must add up exactly to `total_amount` when created through the API.
4. Group and expense queries are scoped to the signed-in user’s memberships.
5. Balances are derived from expenses, splits, and payments; a suggested settle-up transfer is not itself a payment. Payments are recorded against a settlement separately.

## Backend and repository layout

```text
backend/
├── campus_expense/       # Django project settings and top-level routes
├── core/
│   ├── models.py         # Group, membership, expense, split, settlement, payment
│   ├── serializers.py    # Validation and JSON / model conversion
│   ├── views.py          # API viewsets, access rules, balances, settle-up
│   ├── utils.py          # Debt simplification helper
│   ├── urls.py           # Core API routes
│   └── migrations/       # Schema, trigger, view, data and field changes
├── media/                # Uploaded expense and payment receipts
├── manage.py
└── pyproject.toml        # Python dependencies

project_v2/
├── app/                  # Next.js pages: overview, groups, expenses, profile, etc.
├── components/           # Shared app shell and UI components
├── lib/api.ts            # Typed API client, token refresh and media URLs
├── lib/auth-context.tsx  # Frontend authentication state
└── package.json

screenshots/              # Product UI captures used above
learning/                 # DB design, learning screenshots and SQL notes
```

The root-level `frontend/lib/api.ts` is a separate API helper. The current Next.js application and the client imported by its pages are in `project_v2/`.

### API route map

All routes are under `/api/` unless noted.

| Route | Purpose |
| --- | --- |
| `POST /register/` | Create a user account. |
| `POST /token/`, `POST /token/refresh/` | Obtain or refresh JWT tokens. |
| `GET/PATCH /me/` | Read or update the signed-in user’s profile. |
| `/groups/` | List, create, update, and delete groups; includes `discover/`, `/{id}/join/`, `/{id}/balances/`, and `/{id}/settle-up/`. |
| `/group-members/` | List and manage group members. |
| `/expenses/` | List and create expenses, optionally filtered by `?group=<id>`. |
| `/settlements/` | Create and manage settlements. |
| `/payments/` | Record and list payments. |
| `GET /users/?search=<text>` | Search usernames for adding members. |
| `GET /schema/`, `GET /docs/` | OpenAPI schema and Swagger UI. |

## Run locally

### 1. Start PostgreSQL

The current Django settings point at a local PostgreSQL database named `campus_expense_db` on port `5432`. Create that database and make sure the configured local role can connect. The connection is configured in `backend/campus_expense/settings.py`.

```sh
createdb campus_expense_db
```

If you use a different local PostgreSQL role or password, update the `DATABASES` setting before running migrations. The checked-in `backend/db.sqlite3` file is not the active database configuration.

### 2. Install backend dependencies and migrate

```sh
cd backend
uv sync
uv run python manage.py migrate
uv run python manage.py runserver
```

The API is then available at `http://localhost:8000/api/`; Swagger UI is at `http://localhost:8000/api/docs/`. Create an admin account with `uv run python manage.py createsuperuser` if you need the Django admin.

### 3. Start the frontend

In a second terminal from the repository root:

```sh
cd project_v2
pnpm install
pnpm dev
```

Open `http://localhost:3000`. The frontend API client currently targets `http://localhost:8000/api`. Django’s CORS settings currently allow `http://localhost:3000`.

## Learning and design materials

The `learning/` folder contains the original design references and development notes. The DB design PDF is the reference document for the schema; the images below are included here so the folder’s materials are easy to find from the project overview.

- [Campus Hostel Expense Splitting System DB Design (PDF)](<learning/Campus Hostel Expense Splitting System DB Design.pdf>)
- [Trigger SQL notes](learning/trigger-creating-cmd.md)
- [Learning TODO notes](learning/todo.md)

![Learning folder database overview](learning/overview.png)

![Learning folder dashboard reference](learning/dashboard.png)

![Learning folder add-expense reference](learning/add-expense.png)

![Additional learning design image](learning/image.png)

Additional learning captures: [trigger creation screenshot](<learning/Screenshot 2026-11-17 at 7.50.03 PM.png>) · [database/API screenshot](<learning/Screenshot 2026-11-17 at 8.59.44 PM.png>).

## Project report

The submitted report is available at [Campus Expense Splitting DBMS Project Report](Campus_Expense_Splitting_DBMS_Project_Report.pdf). A generated work report is also in [`output/pdf/project-work-report.pdf`](output/pdf/project-work-report.pdf).
