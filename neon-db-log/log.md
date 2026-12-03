(base) gera@Geras-MacBook-Air DBMS-PROJECT %  source /Users/gera/Desktop/DBMS-PROJECT/backend/.venv/bin/activate
(backend) (base) gera@Geras-MacBook-Air DBMS-PROJECT % pg_dump -h localhost -p 5432 -U gera -d campus_expense_db \
  --format=custom --no-owner --no-acl \
  --file=/tmp/campus_expense.dump
(backend) (base) gera@Geras-MacBook-Air DBMS-PROJECT % pg_restore --verbose --exit-on-error --clean --if-exists \
  --no-owner --no-acl --password \
  --dbname='postgresql://neondb_owner@postgresql://neondb_owner:npg_Fq8JRH2SOcDf@ep-restless-dew-bep0lrqz-pooler.c-9.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require/neondb?sslmode=require&channel_binding=require' \
  /tmp/campus_expense.dump
pg_restore: connecting to database for restore
Password: 
pg_restore: error: extra key/value separator "=" in URI query parameter: "channel_binding"
(backend) (base) gera@Geras-MacBook-Air DBMS-PROJECT % pg_restore --verbose --exit-on-error --clean --if-exists \
  --no-owner --no-acl --password \
  --dbname='postgresql://neondb_owner@postgresql://neondb_owner:npg_Fq8JRH2SOcDf@ep-restless-dew-bep0lrqz-pooler.c-9.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require/neondb?sslmode=require&channel_binding=require' \
  /tmp/campus_expense.dump
pg_restore: connecting to database for restore
Password: 
pg_restore: error: extra key/value separator "=" in URI query parameter: "channel_binding"
(backend) (base) gera@Geras-MacBook-Air DBMS-PROJECT % pg_restore --verbose --exit-on-error --clean --if-exists \
  --no-owner --no-acl --password \
  --dbname='postgresql://neondb_owner@postgresql://neondb_owner:npg_Fq8JRH2SOcDf@ep-restless-dew-bep0lrqz-pooler.c-9.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require' \ 
  /tmp/campus_expense.dump
pg_restore: connecting to database for restore
Password: 
pg_restore: error: could not translate host name "postgresql" to address: nodename nor servname provided, or not known
(backend) (base) gera@Geras-MacBook-Air DBMS-PROJECT % ls -lh /tmp/campus_expense.dump
-rw-r--r--@ 1 gera  wheel    50K Dec  3 15:50 /tmp/campus_expense.dump
(backend) (base) gera@Geras-MacBook-Air DBMS-PROJECT % pg_restore --verbose --exit-on-error --clean --if-exists \
  --no-owner --no-acl --password \
  --dbname='postgresql://neondb_owner@ep-restless-dew-bep0lrqz-pooler.c-9.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require' \ 
  /tmp/campus_expense.dump
pg_restore: connecting to database for restore
Password: 
pg_restore: dropping FK CONSTRAINT settlements settlements_to_user_id_9406d1b0_fk_auth_user_id
pg_restore: dropping FK CONSTRAINT settlements settlements_group_id_e7c9b03f_fk_groups_id
pg_restore: dropping FK CONSTRAINT settlements settlements_from_user_id_314513dc_fk_auth_user_id
pg_restore: dropping FK CONSTRAINT payments payments_settlement_id_d1d8d69e_fk_settlements_id
pg_restore: dropping FK CONSTRAINT groups groups_created_by_id_08087710_fk_auth_user_id
pg_restore: dropping FK CONSTRAINT group_members group_members_user_id_cffc0595_fk_auth_user_id
pg_restore: dropping FK CONSTRAINT group_members group_members_group_id_68d06a36_fk_groups_id
pg_restore: dropping FK CONSTRAINT expenses expenses_paid_by_id_5d6c4405_fk_auth_user_id
pg_restore: dropping FK CONSTRAINT expenses expenses_group_id_47dc7fc4_fk_groups_id
pg_restore: dropping FK CONSTRAINT expense_splits expense_splits_user_id_412021a1_fk_auth_user_id
pg_restore: dropping FK CONSTRAINT expense_splits expense_splits_expense_id_163de5cd_fk_expenses_id
pg_restore: dropping FK CONSTRAINT django_admin_log django_admin_log_user_id_c564eba6_fk_auth_user_id
pg_restore: dropping FK CONSTRAINT django_admin_log django_admin_log_content_type_id_c4bce8eb_fk_django_co
pg_restore: dropping FK CONSTRAINT auth_user_user_permissions auth_user_user_permissions_user_id_a95ead1b_fk_auth_user_id
pg_restore: dropping FK CONSTRAINT auth_user_user_permissions auth_user_user_permi_permission_id_1fbb5f2c_fk_auth_perm
pg_restore: dropping FK CONSTRAINT auth_user_groups auth_user_groups_user_id_6a12ed8b_fk_auth_user_id
pg_restore: dropping FK CONSTRAINT auth_user_groups auth_user_groups_group_id_97559544_fk_auth_group_id
pg_restore: dropping FK CONSTRAINT auth_permission auth_permission_content_type_id_2f476e4b_fk_django_co
pg_restore: dropping FK CONSTRAINT auth_group_permissions auth_group_permissions_group_id_b120cbf9_fk_auth_group_id
pg_restore: dropping FK CONSTRAINT auth_group_permissions auth_group_permissio_permission_id_84c5c92e_fk_auth_perm
pg_restore: dropping TRIGGER expense_splits trg_check_split_sum
pg_restore: dropping INDEX settlements_to_user_id_9406d1b0
pg_restore: dropping INDEX settlements_group_id_e7c9b03f
pg_restore: dropping INDEX settlements_from_user_id_314513dc
pg_restore: dropping INDEX payments_settlement_id_d1d8d69e
pg_restore: dropping INDEX groups_created_by_id_08087710
pg_restore: dropping INDEX group_members_user_id_cffc0595
pg_restore: dropping INDEX group_members_group_id_68d06a36
pg_restore: dropping INDEX expenses_paid_by_id_5d6c4405
pg_restore: dropping INDEX expenses_group_id_47dc7fc4
pg_restore: dropping INDEX expense_splits_user_id_412021a1
pg_restore: dropping INDEX expense_splits_expense_id_163de5cd
pg_restore: dropping INDEX django_session_session_key_c0390e0f_like
pg_restore: dropping INDEX django_session_expire_date_a5c62663
pg_restore: dropping INDEX django_admin_log_user_id_c564eba6
pg_restore: dropping INDEX django_admin_log_content_type_id_c4bce8eb
pg_restore: dropping INDEX auth_user_username_6821ab7c_like
pg_restore: dropping INDEX auth_user_user_permissions_user_id_a95ead1b
pg_restore: dropping INDEX auth_user_user_permissions_permission_id_1fbb5f2c
pg_restore: dropping INDEX auth_user_groups_user_id_6a12ed8b
pg_restore: dropping INDEX auth_user_groups_group_id_97559544
pg_restore: dropping INDEX auth_permission_content_type_id_2f476e4b
pg_restore: dropping INDEX auth_group_permissions_permission_id_84c5c92e
pg_restore: dropping INDEX auth_group_permissions_group_id_b120cbf9
pg_restore: dropping INDEX auth_group_name_a6ea08ec_like
pg_restore: dropping CONSTRAINT settlements settlements_pkey
pg_restore: dropping CONSTRAINT payments payments_pkey
pg_restore: dropping CONSTRAINT groups groups_pkey
pg_restore: dropping CONSTRAINT group_members group_members_pkey
pg_restore: dropping CONSTRAINT group_members group_members_group_id_user_id_8ea8a2f7_uniq
pg_restore: dropping CONSTRAINT expenses expenses_pkey
pg_restore: dropping CONSTRAINT expense_splits expense_splits_pkey
pg_restore: dropping CONSTRAINT django_session django_session_pkey
pg_restore: dropping CONSTRAINT django_migrations django_migrations_pkey
pg_restore: dropping CONSTRAINT django_content_type django_content_type_pkey
pg_restore: dropping CONSTRAINT django_content_type django_content_type_app_label_model_76bd3d3b_uniq
pg_restore: dropping CONSTRAINT django_admin_log django_admin_log_pkey
pg_restore: dropping CONSTRAINT auth_user auth_user_username_key
pg_restore: dropping CONSTRAINT auth_user_user_permissions auth_user_user_permissions_user_id_permission_id_14a6b632_uniq
pg_restore: dropping CONSTRAINT auth_user_user_permissions auth_user_user_permissions_pkey
pg_restore: dropping CONSTRAINT auth_user auth_user_pkey
pg_restore: dropping CONSTRAINT auth_user_groups auth_user_groups_user_id_group_id_94350c0c_uniq
pg_restore: dropping CONSTRAINT auth_user_groups auth_user_groups_pkey
pg_restore: dropping CONSTRAINT auth_permission auth_permission_pkey
pg_restore: dropping CONSTRAINT auth_permission auth_permission_content_type_id_codename_01ab375a_uniq
pg_restore: dropping CONSTRAINT auth_group auth_group_pkey
pg_restore: dropping CONSTRAINT auth_group_permissions auth_group_permissions_pkey
pg_restore: dropping CONSTRAINT auth_group_permissions auth_group_permissions_group_id_permission_id_0cd325b0_uniq
pg_restore: dropping CONSTRAINT auth_group auth_group_name_key
pg_restore: dropping SEQUENCE settlements_id_seq
pg_restore: dropping TABLE settlements
pg_restore: dropping SEQUENCE payments_id_seq
pg_restore: dropping TABLE payments
pg_restore: dropping SEQUENCE groups_id_seq
pg_restore: dropping SEQUENCE group_members_id_seq
pg_restore: dropping TABLE group_members
pg_restore: dropping SEQUENCE expenses_id_seq
pg_restore: dropping VIEW expense_summary
pg_restore: dropping TABLE groups
pg_restore: dropping TABLE expenses
pg_restore: dropping SEQUENCE expense_splits_id_seq
pg_restore: dropping TABLE expense_splits
pg_restore: dropping TABLE django_session
pg_restore: dropping SEQUENCE django_migrations_id_seq
pg_restore: dropping TABLE django_migrations
pg_restore: dropping SEQUENCE django_content_type_id_seq
pg_restore: dropping TABLE django_content_type
pg_restore: dropping SEQUENCE django_admin_log_id_seq
pg_restore: dropping TABLE django_admin_log
pg_restore: dropping SEQUENCE auth_user_user_permissions_id_seq
pg_restore: dropping TABLE auth_user_user_permissions
pg_restore: dropping SEQUENCE auth_user_id_seq
pg_restore: dropping SEQUENCE auth_user_groups_id_seq
pg_restore: dropping TABLE auth_user_groups
pg_restore: dropping TABLE auth_user
pg_restore: dropping SEQUENCE auth_permission_id_seq
pg_restore: dropping TABLE auth_permission
pg_restore: dropping SEQUENCE auth_group_permissions_id_seq
pg_restore: dropping TABLE auth_group_permissions
pg_restore: dropping SEQUENCE auth_group_id_seq
pg_restore: dropping TABLE auth_group
pg_restore: dropping FUNCTION check_split_sum()
pg_restore: creating FUNCTION "public.check_split_sum()"
pg_restore: creating TABLE "public.auth_group"
pg_restore: creating SEQUENCE "public.auth_group_id_seq"
pg_restore: creating TABLE "public.auth_group_permissions"
pg_restore: creating SEQUENCE "public.auth_group_permissions_id_seq"
pg_restore: creating TABLE "public.auth_permission"
pg_restore: creating SEQUENCE "public.auth_permission_id_seq"
pg_restore: creating TABLE "public.auth_user"
pg_restore: creating TABLE "public.auth_user_groups"
pg_restore: creating SEQUENCE "public.auth_user_groups_id_seq"
pg_restore: creating SEQUENCE "public.auth_user_id_seq"
pg_restore: creating TABLE "public.auth_user_user_permissions"
pg_restore: creating SEQUENCE "public.auth_user_user_permissions_id_seq"
pg_restore: creating TABLE "public.django_admin_log"
pg_restore: creating SEQUENCE "public.django_admin_log_id_seq"
pg_restore: creating TABLE "public.django_content_type"
pg_restore: creating SEQUENCE "public.django_content_type_id_seq"
pg_restore: creating TABLE "public.django_migrations"
pg_restore: creating SEQUENCE "public.django_migrations_id_seq"
pg_restore: creating TABLE "public.django_session"
pg_restore: creating TABLE "public.expense_splits"
pg_restore: creating SEQUENCE "public.expense_splits_id_seq"
pg_restore: creating TABLE "public.expenses"
pg_restore: creating TABLE "public.groups"
pg_restore: creating VIEW "public.expense_summary"
pg_restore: creating SEQUENCE "public.expenses_id_seq"
pg_restore: creating TABLE "public.group_members"
pg_restore: creating SEQUENCE "public.group_members_id_seq"
pg_restore: creating SEQUENCE "public.groups_id_seq"
pg_restore: creating TABLE "public.payments"
pg_restore: creating SEQUENCE "public.payments_id_seq"
pg_restore: creating TABLE "public.settlements"
pg_restore: creating SEQUENCE "public.settlements_id_seq"
pg_restore: processing data for table "public.auth_group"
pg_restore: processing data for table "public.auth_group_permissions"
pg_restore: processing data for table "public.auth_permission"
pg_restore: processing data for table "public.auth_user"
pg_restore: processing data for table "public.auth_user_groups"
pg_restore: processing data for table "public.auth_user_user_permissions"
pg_restore: processing data for table "public.django_admin_log"
pg_restore: processing data for table "public.django_content_type"
pg_restore: processing data for table "public.django_migrations"
pg_restore: processing data for table "public.django_session"
pg_restore: processing data for table "public.expense_splits"
pg_restore: processing data for table "public.expenses"
pg_restore: processing data for table "public.group_members"
pg_restore: processing data for table "public.groups"
pg_restore: processing data for table "public.payments"
pg_restore: processing data for table "public.settlements"
pg_restore: executing SEQUENCE SET auth_group_id_seq
pg_restore: executing SEQUENCE SET auth_group_permissions_id_seq
pg_restore: executing SEQUENCE SET auth_permission_id_seq
pg_restore: executing SEQUENCE SET auth_user_groups_id_seq
pg_restore: executing SEQUENCE SET auth_user_id_seq
pg_restore: executing SEQUENCE SET auth_user_user_permissions_id_seq
pg_restore: executing SEQUENCE SET django_admin_log_id_seq
pg_restore: executing SEQUENCE SET django_content_type_id_seq
pg_restore: executing SEQUENCE SET django_migrations_id_seq
pg_restore: executing SEQUENCE SET expense_splits_id_seq
pg_restore: executing SEQUENCE SET expenses_id_seq
pg_restore: executing SEQUENCE SET group_members_id_seq
pg_restore: executing SEQUENCE SET groups_id_seq
pg_restore: executing SEQUENCE SET payments_id_seq
pg_restore: executing SEQUENCE SET settlements_id_seq
pg_restore: creating CONSTRAINT "public.auth_group auth_group_name_key"
pg_restore: creating CONSTRAINT "public.auth_group_permissions auth_group_permissions_group_id_permission_id_0cd325b0_uniq"
pg_restore: creating CONSTRAINT "public.auth_group_permissions auth_group_permissions_pkey"
pg_restore: creating CONSTRAINT "public.auth_group auth_group_pkey"
pg_restore: creating CONSTRAINT "public.auth_permission auth_permission_content_type_id_codename_01ab375a_uniq"
pg_restore: creating CONSTRAINT "public.auth_permission auth_permission_pkey"
pg_restore: creating CONSTRAINT "public.auth_user_groups auth_user_groups_pkey"
pg_restore: creating CONSTRAINT "public.auth_user_groups auth_user_groups_user_id_group_id_94350c0c_uniq"
pg_restore: creating CONSTRAINT "public.auth_user auth_user_pkey"
pg_restore: creating CONSTRAINT "public.auth_user_user_permissions auth_user_user_permissions_pkey"
pg_restore: creating CONSTRAINT "public.auth_user_user_permissions auth_user_user_permissions_user_id_permission_id_14a6b632_uniq"
pg_restore: creating CONSTRAINT "public.auth_user auth_user_username_key"
pg_restore: creating CONSTRAINT "public.django_admin_log django_admin_log_pkey"
pg_restore: creating CONSTRAINT "public.django_content_type django_content_type_app_label_model_76bd3d3b_uniq"
pg_restore: creating CONSTRAINT "public.django_content_type django_content_type_pkey"
pg_restore: creating CONSTRAINT "public.django_migrations django_migrations_pkey"
pg_restore: creating CONSTRAINT "public.django_session django_session_pkey"
pg_restore: creating CONSTRAINT "public.expense_splits expense_splits_pkey"
pg_restore: creating CONSTRAINT "public.expenses expenses_pkey"
pg_restore: creating CONSTRAINT "public.group_members group_members_group_id_user_id_8ea8a2f7_uniq"
pg_restore: creating CONSTRAINT "public.group_members group_members_pkey"
pg_restore: creating CONSTRAINT "public.groups groups_pkey"
pg_restore: creating CONSTRAINT "public.payments payments_pkey"
pg_restore: creating CONSTRAINT "public.settlements settlements_pkey"
pg_restore: creating INDEX "public.auth_group_name_a6ea08ec_like"
pg_restore: creating INDEX "public.auth_group_permissions_group_id_b120cbf9"
pg_restore: creating INDEX "public.auth_group_permissions_permission_id_84c5c92e"
pg_restore: creating INDEX "public.auth_permission_content_type_id_2f476e4b"
pg_restore: creating INDEX "public.auth_user_groups_group_id_97559544"
pg_restore: creating INDEX "public.auth_user_groups_user_id_6a12ed8b"
pg_restore: creating INDEX "public.auth_user_user_permissions_permission_id_1fbb5f2c"
pg_restore: creating INDEX "public.auth_user_user_permissions_user_id_a95ead1b"
pg_restore: creating INDEX "public.auth_user_username_6821ab7c_like"
pg_restore: creating INDEX "public.django_admin_log_content_type_id_c4bce8eb"
pg_restore: creating INDEX "public.django_admin_log_user_id_c564eba6"
pg_restore: creating INDEX "public.django_session_expire_date_a5c62663"
pg_restore: creating INDEX "public.django_session_session_key_c0390e0f_like"
pg_restore: creating INDEX "public.expense_splits_expense_id_163de5cd"
pg_restore: creating INDEX "public.expense_splits_user_id_412021a1"
pg_restore: creating INDEX "public.expenses_group_id_47dc7fc4"
pg_restore: creating INDEX "public.expenses_paid_by_id_5d6c4405"
pg_restore: creating INDEX "public.group_members_group_id_68d06a36"
pg_restore: creating INDEX "public.group_members_user_id_cffc0595"
pg_restore: creating INDEX "public.groups_created_by_id_08087710"
pg_restore: creating INDEX "public.payments_settlement_id_d1d8d69e"
pg_restore: creating INDEX "public.settlements_from_user_id_314513dc"
pg_restore: creating INDEX "public.settlements_group_id_e7c9b03f"
pg_restore: creating INDEX "public.settlements_to_user_id_9406d1b0"
pg_restore: creating TRIGGER "public.expense_splits trg_check_split_sum"
pg_restore: creating FK CONSTRAINT "public.auth_group_permissions auth_group_permissio_permission_id_84c5c92e_fk_auth_perm"
pg_restore: creating FK CONSTRAINT "public.auth_group_permissions auth_group_permissions_group_id_b120cbf9_fk_auth_group_id"
pg_restore: creating FK CONSTRAINT "public.auth_permission auth_permission_content_type_id_2f476e4b_fk_django_co"
pg_restore: creating FK CONSTRAINT "public.auth_user_groups auth_user_groups_group_id_97559544_fk_auth_group_id"
pg_restore: creating FK CONSTRAINT "public.auth_user_groups auth_user_groups_user_id_6a12ed8b_fk_auth_user_id"
pg_restore: creating FK CONSTRAINT "public.auth_user_user_permissions auth_user_user_permi_permission_id_1fbb5f2c_fk_auth_perm"
pg_restore: creating FK CONSTRAINT "public.auth_user_user_permissions auth_user_user_permissions_user_id_a95ead1b_fk_auth_user_id"
pg_restore: creating FK CONSTRAINT "public.django_admin_log django_admin_log_content_type_id_c4bce8eb_fk_django_co"
pg_restore: creating FK CONSTRAINT "public.django_admin_log django_admin_log_user_id_c564eba6_fk_auth_user_id"
pg_restore: creating FK CONSTRAINT "public.expense_splits expense_splits_expense_id_163de5cd_fk_expenses_id"
pg_restore: creating FK CONSTRAINT "public.expense_splits expense_splits_user_id_412021a1_fk_auth_user_id"
pg_restore: creating FK CONSTRAINT "public.expenses expenses_group_id_47dc7fc4_fk_groups_id"
pg_restore: creating FK CONSTRAINT "public.expenses expenses_paid_by_id_5d6c4405_fk_auth_user_id"
pg_restore: creating FK CONSTRAINT "public.group_members group_members_group_id_68d06a36_fk_groups_id"
pg_restore: creating FK CONSTRAINT "public.group_members group_members_user_id_cffc0595_fk_auth_user_id"
pg_restore: creating FK CONSTRAINT "public.groups groups_created_by_id_08087710_fk_auth_user_id"
pg_restore: creating FK CONSTRAINT "public.payments payments_settlement_id_d1d8d69e_fk_settlements_id"
pg_restore: creating FK CONSTRAINT "public.settlements settlements_from_user_id_314513dc_fk_auth_user_id"
pg_restore: creating FK CONSTRAINT "public.settlements settlements_group_id_e7c9b03f_fk_groups_id"
pg_restore: creating FK CONSTRAINT "public.settlements settlements_to_user_id_9406d1b0_fk_auth_user_id"