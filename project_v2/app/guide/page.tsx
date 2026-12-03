import { AppShell } from '@/components/app-shell'
import { Activity, ArrowDownToLine, ArrowRight, BookOpen, Check, Database, FileCheck2, GitBranch, Layers3, LockKeyhole, ReceiptText, ShieldCheck } from 'lucide-react'

const tables = [
  { name: 'auth_user', color: 'purple', description: 'Django’s built-in accounts table. Other records point to users by ID.' },
  { name: 'groups', color: 'blue', description: 'A shared ledger with a name, creator, description, and creation date.' },
  { name: 'group_members', color: 'blue', description: 'Joins users to groups and stores each member’s role. A unique constraint prevents duplicate membership.' },
  { name: 'expenses', color: 'green', description: 'One expense in a group: who paid, the total, date, category, and optional receipt path.' },
  { name: 'expense_splits', color: 'green', description: 'The share owed by one user for one expense. One row per person’s share.' },
  { name: 'settlements', color: 'orange', description: 'A suggested or agreed transfer between a sender and recipient in a group.' },
  { name: 'payments', color: 'orange', description: 'A payment recorded against a settlement, with amount, date, method, and optional proof.' },
]

const concepts = [
  { icon: Layers3, title: 'Relational structure', text: 'Related facts are stored in separate tables and connected by foreign keys. A group can have many members and expenses; each expense can have many split rows.' },
  { icon: Check, title: 'Validation at two levels', text: 'The API checks that expense shares equal the total, users belong to the group, and split users are unique. A PostgreSQL trigger rejects inserted splits that make the running sum exceed the expense total.' },
  { icon: Activity, title: 'Atomic expense writes', text: 'Creating an expense and its splits runs in one database transaction. If any split fails, the expense write rolls back with it.' },
  { icon: Database, title: 'SQL view and balance query', text: 'The expense_summary view joins expenses to group names for reporting. The balance endpoint uses a parameterized SQL query to aggregate paid, owed, sent, and received amounts.' },
  { icon: ShieldCheck, title: 'Access follows membership', text: 'JWTs identify the signed-in user. API views check group membership and admin roles before returning or changing group data.' },
  { icon: ReceiptText, title: 'Files and records', text: 'Receipt images live in media storage; the database stores their file paths and links them to expenses or payments.' },
]

const tableColors: Record<string, string> = {
  purple: 'border-purple-200 bg-purple-50 text-purple-800',
  blue: 'border-blue-200 bg-blue-50 text-blue-800',
  green: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  orange: 'border-orange-200 bg-orange-50 text-orange-800',
}

export default function GuidePage() {
  return (
    <AppShell title="How It Works">
      <section className="mb-7 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#28205f] via-[#5145c6] to-[#887df0] p-6 text-white shadow-[0_16px_40px_rgba(66,54,170,.18)] sm:p-9">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-white/75"><BookOpen size={15}/> Project guide</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">How SplitMate works</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-white/80 sm:text-base">A tour of the database, the balance and settle-up logic, and the backend rules that keep shared expenses consistent.</p>
        <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold sm:gap-3">
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-2">Django REST API</span>
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-2">PostgreSQL</span>
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-2">Next.js + TypeScript</span>
        </div>
      </section>

      <section className="mb-7 rounded-[24px] border border-[#eeedfa] bg-white p-5 sm:p-7">
        <div className="mb-5 flex items-start gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#eeedff] text-[#5145d1]"><GitBranch size={19}/></span><div><h2 className="text-xl font-bold">One request, from screen to database</h2><p className="mt-1 text-sm text-[#77778f]">Each layer has a clear job.</p></div></div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {[
            ['1', 'Next.js screen', 'Collects input and calls a typed function in `lib/api.ts`.'],
            ['2', 'REST request', 'Sends JSON or an image upload, with a JWT for protected actions.'],
            ['3', 'Django view + serializer', 'Checks access, validates fields, and shapes the response.'],
            ['4', 'ORM or SQL', 'Writes relational records or calculates group balances.'],
            ['5', 'PostgreSQL + media', 'Stores structured data and receipt file paths; images are stored as files.'],
          ].map(([number, title, text], index) => <article key={number} className="relative rounded-2xl bg-[#f8f7ff] p-4">
            <span className="mb-3 grid size-8 place-items-center rounded-full bg-[#6256df] text-sm font-bold text-white">{number}</span>
            <h3 className="text-sm font-bold">{title}</h3><p className="mt-1 text-xs leading-5 text-[#6f6d84]">{text}</p>
            {index < 4 && <ArrowRight aria-hidden="true" size={16} className="absolute -right-[13px] top-6 z-10 hidden text-[#aaa6dc] xl:block"/>}
          </article>)}
        </div>
      </section>

      <section className="mb-7 rounded-[24px] border border-[#eeedfa] bg-white p-5 sm:p-7">
        <div className="mb-5 flex items-start gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#e7f7f1] text-[#08794f]"><Database size={19}/></span><div><h2 className="text-xl font-bold">Database structure</h2><p className="mt-1 text-sm text-[#77778f]">The project tables connect to Django’s built-in `auth_user` table.</p></div></div>
        <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {tables.map(table => <article key={table.name} className={`rounded-2xl border p-4 ${tableColors[table.color]}`}>
            <h3 className="font-mono text-sm font-bold">{table.name}</h3><p className="mt-2 text-xs leading-5 text-[#55536b]">{table.description}</p>
          </article>)}
        </div>
        <div className="rounded-2xl bg-[#f7f6ff] p-4 sm:p-5">
          <h3 className="text-sm font-bold">How the records connect</h3>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#4f4d67]">
            <span className="rounded-lg bg-white px-3 py-2">Users</span><ArrowRight size={14}/><span className="rounded-lg bg-white px-3 py-2">Group members</span><ArrowRight size={14}/><span className="rounded-lg bg-white px-3 py-2">Groups</span>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#4f4d67]">
            <span className="rounded-lg bg-white px-3 py-2">Groups</span><ArrowRight size={14}/><span className="rounded-lg bg-white px-3 py-2">Expenses</span><ArrowRight size={14}/><span className="rounded-lg bg-white px-3 py-2">Expense splits</span><ArrowRight size={14}/><span className="rounded-lg bg-white px-3 py-2">Users who owe</span>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#4f4d67]">
            <span className="rounded-lg bg-white px-3 py-2">Groups</span><ArrowRight size={14}/><span className="rounded-lg bg-white px-3 py-2">Settlements</span><ArrowRight size={14}/><span className="rounded-lg bg-white px-3 py-2">Payments</span>
          </div>
        </div>
      </section>

      <section className="mb-7 rounded-[24px] border border-[#eeedfa] bg-white p-5 sm:p-7">
        <div className="mb-5 flex items-start gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#fff0e8] text-[#bf5b20]"><ArrowDownToLine size={19}/></span><div><h2 className="text-xl font-bold">How settle-up suggestions are calculated</h2><p className="mt-1 text-sm text-[#77778f]">Balances are computed first; then the algorithm matches debtors with creditors.</p></div></div>
        <div className="grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
          <div className="space-y-3">
            {[
              ['Calculate each net balance', 'Net = paid for expenses − share owed + payments sent − payments received. A positive result means the group owes that member; a negative result means the member owes the group.'],
              ['Separate debtors and creditors', 'Positive balances become creditors. Negative balances become debtors. The algorithm sorts both lists by the largest amount outstanding.'],
              ['Match one debtor to one creditor', 'Transfer the smaller of the debtor’s remaining debt and the creditor’s remaining credit.'],
              ['Reduce balances and continue', 'Subtract the transfer from both outstanding amounts. Move past anyone whose balance reaches zero, and repeat until the lists are settled.'],
            ].map(([title, text], index) => <div key={title} className="flex gap-3 rounded-2xl bg-[#faf9ff] p-4">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#6256df] text-xs font-bold text-white">{index + 1}</span><div><h3 className="text-sm font-bold">{title}</h3><p className="mt-1 text-xs leading-5 text-[#6f6d84]">{text}</p></div>
            </div>)}
          </div>
          <aside className="rounded-2xl bg-[#28205f] p-5 text-white">
            <p className="text-xs font-bold uppercase tracking-[.14em] text-white/65">Example</p>
            <h3 className="mt-2 text-lg font-bold">Three people, two transfers</h3>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between rounded-xl bg-white/10 px-3 py-2"><span>Asha is owed</span><strong>₹500</strong></div>
              <div className="flex justify-between rounded-xl bg-white/10 px-3 py-2"><span>Ben owes</span><strong>₹300</strong></div>
              <div className="flex justify-between rounded-xl bg-white/10 px-3 py-2"><span>Chen owes</span><strong>₹200</strong></div>
            </div>
            <div className="my-4 h-px bg-white/15"/>
            <p className="text-xs font-semibold text-white/65">Suggested transfers</p>
            <p className="mt-2 rounded-xl bg-white/10 px-3 py-2 text-sm"><strong>Ben → Asha</strong><span className="float-right">₹300</span></p>
            <p className="mt-2 rounded-xl bg-white/10 px-3 py-2 text-sm"><strong>Chen → Asha</strong><span className="float-right">₹200</span></p>
            <p className="mt-4 text-xs leading-5 text-white/65">A suggestion is not a payment. The transfer is recorded separately as a settlement and payment.</p>
          </aside>
        </div>
      </section>

      <section className="mb-7">
        <div className="mb-4"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.14em] text-[#6256df]"><FileCheck2 size={15}/> Important concepts</p><h2 className="mt-2 text-2xl font-bold tracking-tight">What keeps the ledger consistent</h2></div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {concepts.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-[22px] border border-[#eeedfa] bg-white p-5">
            <span className="grid size-10 place-items-center rounded-xl bg-[#f1efff] text-[#5145d1]"><Icon size={19}/></span><h3 className="mt-4 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#74738a]">{text}</p>
          </article>)}
        </div>
      </section>

      <section className="rounded-[24px] border border-[#e5e2fb] bg-[#f2f0ff] p-5 sm:p-7">
        <div className="flex items-start gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-[#5145d1]"><LockKeyhole size={19}/></span><div><h2 className="text-lg font-bold">A few important distinctions</h2>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-[#5f5d77]">
            <li><strong className="text-[#302b67]">Expense split:</strong> the amount a member owes for a recorded expense.</li>
            <li><strong className="text-[#302b67]">Settlement suggestion:</strong> a calculated transfer that would reduce outstanding balances.</li>
            <li><strong className="text-[#302b67]">Payment:</strong> a record that money was actually paid toward a settlement.</li>
            <li><strong className="text-[#302b67]">Migration:</strong> a versioned database change; migrations create the schema and add the SQL view and trigger.</li>
          </ul>
        </div></div>
      </section>
    </AppShell>
  )
}
