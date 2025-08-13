-- CreateTable
CREATE TABLE "public"."users" (
    "id" UUID NOT NULL,
    "employee_id" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "company_mail" TEXT,
    "password" TEXT NOT NULL,
    "remember_me" BOOLEAN NOT NULL,
    "status" TEXT NOT NULL,
    "created_at" TIMESTAMP(3),
    "updated_at" TIMESTAMP(3),
    "deleted_at" TIMESTAMP(3)
);

-- CreateTable
CREATE TABLE "public"."employees" (
    "id" UUID NOT NULL,
    "tenant_id" TEXT,
    "first_name" TEXT NOT NULL,
    "last_name" TEXT,
    "avatar" TEXT,
    "phone_number" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deleted_at" TIMESTAMP(3)
);

-- CreateTable
CREATE TABLE "public"."positions" (
    "id" UUID NOT NULL,
    "tenant_id" TEXT,
    "name" TEXT NOT NULL,
    "parent_id" TEXT,
    "description" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deleted_at" TIMESTAMP(3)
);

-- CreateTable
CREATE TABLE "public"."employees_positions" (
    "id" UUID NOT NULL,
    "employee_id" TEXT NOT NULL,
    "position_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3),
    "updated_at" TIMESTAMP(3)
);

-- CreateTable
CREATE TABLE "public"."roles" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "tenant_id" TEXT,
    "parent_id" TEXT
);

-- CreateTable
CREATE TABLE "public"."employee_roles" (
    "id" UUID NOT NULL,
    "employee_id" TEXT NOT NULL,
    "role_id" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "public"."absences" (
    "id" UUID NOT NULL,
    "clock_in" TIMESTAMP(3),
    "clock_out" TIMESTAMP(3),
    "employee_id" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "users_id_key" ON "public"."users"("id");

-- CreateIndex
CREATE INDEX "users_email_company_mail_password_id_employee_id_idx" ON "public"."users"("email", "company_mail", "password", "id", "employee_id");

-- CreateIndex
CREATE UNIQUE INDEX "employees_id_key" ON "public"."employees"("id");

-- CreateIndex
CREATE INDEX "employees_id_tenant_id_idx" ON "public"."employees"("id", "tenant_id");

-- CreateIndex
CREATE UNIQUE INDEX "positions_id_key" ON "public"."positions"("id");

-- CreateIndex
CREATE INDEX "positions_tenant_id_id_parent_id_idx" ON "public"."positions"("tenant_id", "id", "parent_id");

-- CreateIndex
CREATE UNIQUE INDEX "employees_positions_id_key" ON "public"."employees_positions"("id");

-- CreateIndex
CREATE UNIQUE INDEX "roles_id_key" ON "public"."roles"("id");

-- CreateIndex
CREATE INDEX "roles_parent_id_tenant_id_id_idx" ON "public"."roles"("parent_id", "tenant_id", "id");

-- CreateIndex
CREATE UNIQUE INDEX "employee_roles_id_key" ON "public"."employee_roles"("id");

-- CreateIndex
CREATE UNIQUE INDEX "absences_id_key" ON "public"."absences"("id");
