import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1715000000000 implements MigrationInterface {
    name = 'InitialSchema1715000000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        // Enums
        await queryRunner.query(`CREATE TYPE "users_role_enum" AS ENUM('admin', 'barber', 'client')`);
        await queryRunner.query(`CREATE TYPE "bookings_status_enum" AS ENUM('pending', 'confirmed', 'completed', 'cancelled', 'no_show')`);
        await queryRunner.query(`CREATE TYPE "queue_entries_status_enum" AS ENUM('waiting', 'serving', 'completed', 'cancelled')`);
        await queryRunner.query(`CREATE TYPE "notifications_type_enum" AS ENUM('sms', 'email')`);
        await queryRunner.query(`CREATE TYPE "notifications_status_enum" AS ENUM('pending', 'sent', 'failed')`);

        // Users
        await queryRunner.query(`CREATE TABLE "users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "full_name" character varying NOT NULL, "email" character varying NOT NULL, "password_hash" character varying NOT NULL, "role" "users_role_enum" NOT NULL DEFAULT 'client', CONSTRAINT "UQ_97672df88af87152aed6272e65e" UNIQUE ("email"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_97672df88af87152aed6272e65e" ON "users" ("email") `);

        // Barbers
        await queryRunner.query(`CREATE TABLE "barbers" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "user_id" uuid NOT NULL, "specialties" text[] NOT NULL DEFAULT '{}', "working_hours" jsonb NOT NULL DEFAULT '{}', "is_active" boolean NOT NULL DEFAULT true, CONSTRAINT "REL_7424683074092473998749471" UNIQUE ("user_id"), CONSTRAINT "PK_643641757f5902062f08675c225" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_643641757f5902062f08675c225" ON "barbers" ("is_active") `);

        // Clients
        await queryRunner.query(`CREATE TABLE "clients" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "user_id" uuid NOT NULL, "phone" character varying, "visit_count" integer NOT NULL DEFAULT 0, "notes" text, CONSTRAINT "REL_f1ecd0e627f510d170f6348d07" UNIQUE ("user_id"), CONSTRAINT "PK_f1ecd0e627f510d170f6348d07" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_client_phone" ON "clients" ("phone") `);

        // Services
        await queryRunner.query(`CREATE TABLE "services" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "name" character varying NOT NULL, "description" character varying, "duration_minutes" integer NOT NULL, "price" numeric(10,2) NOT NULL, "category" character varying NOT NULL DEFAULT 'General', CONSTRAINT "PK_ba2d347a3168a296416c6c33b2a" PRIMARY KEY ("id"))`);

        // Bookings
        await queryRunner.query(`CREATE TABLE "bookings" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "barber_id" uuid NOT NULL, "client_id" uuid NOT NULL, "service_id" uuid NOT NULL, "start_time" TIMESTAMP NOT NULL, "end_time" TIMESTAMP NOT NULL, "status" "bookings_status_enum" NOT NULL DEFAULT 'pending', CONSTRAINT "PK_bee68559d14392744543ee513ac" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_booking_start" ON "bookings" ("start_time") `);
        await queryRunner.query(`CREATE INDEX "IDX_booking_status" ON "bookings" ("status") `);

        // Queue
        await queryRunner.query(`CREATE TABLE "queue_entries" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "client_id" uuid NOT NULL, "barber_id" uuid, "service_id" uuid NOT NULL, "position" integer NOT NULL, "status" "queue_entries_status_enum" NOT NULL DEFAULT 'waiting', "estimated_wait_minutes" integer NOT NULL, CONSTRAINT "PK_2c96c4d62287c897621469e776e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_queue_status" ON "queue_entries" ("status") `);

        // Notifications
        await queryRunner.query(`CREATE TABLE "notifications" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "client_id" uuid NOT NULL, "booking_id" uuid, "type" "notifications_type_enum" NOT NULL, "content" text NOT NULL, "scheduled_at" TIMESTAMP NOT NULL, "sent_at" TIMESTAMP, "status" "notifications_status_enum" NOT NULL DEFAULT 'pending', CONSTRAINT "PK_6a0fbd6039564fd79e8245fd077" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_notification_scheduled" ON "notifications" ("scheduled_at") `);
        await queryRunner.query(`CREATE INDEX "IDX_notification_status" ON "notifications" ("status") `);

        // Foreign Keys
        await queryRunner.query(`ALTER TABLE "barbers" ADD CONSTRAINT "FK_barbers_users" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE`);
        await queryRunner.query(`ALTER TABLE "clients" ADD CONSTRAINT "FK_clients_users" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE`);
        await queryRunner.query(`ALTER TABLE "bookings" ADD CONSTRAINT "FK_bookings_barbers" FOREIGN KEY ("barber_id") REFERENCES "barbers"("id")`);
        await queryRunner.query(`ALTER TABLE "bookings" ADD CONSTRAINT "FK_bookings_clients" FOREIGN KEY ("client_id") REFERENCES "clients"("id")`);
        await queryRunner.query(`ALTER TABLE "bookings" ADD CONSTRAINT "FK_bookings_services" FOREIGN KEY ("service_id") REFERENCES "services"("id")`);
        await queryRunner.query(`ALTER TABLE "queue_entries" ADD CONSTRAINT "FK_queue_clients" FOREIGN KEY ("client_id") REFERENCES "clients"("id")`);
        await queryRunner.query(`ALTER TABLE "queue_entries" ADD CONSTRAINT "FK_queue_barbers" FOREIGN KEY ("barber_id") REFERENCES "barbers"("id")`);
        await queryRunner.query(`ALTER TABLE "queue_entries" ADD CONSTRAINT "FK_queue_services" FOREIGN KEY ("service_id") REFERENCES "services"("id")`);
        await queryRunner.query(`ALTER TABLE "notifications" ADD CONSTRAINT "FK_notifications_clients" FOREIGN KEY ("client_id") REFERENCES "clients"("id")`);
        await queryRunner.query(`ALTER TABLE "notifications" ADD CONSTRAINT "FK_notifications_bookings" FOREIGN KEY ("booking_id") REFERENCES "bookings"("id")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "notifications"`);
        await queryRunner.query(`DROP TABLE "queue_entries"`);
        await queryRunner.query(`DROP TABLE "bookings"`);
        await queryRunner.query(`DROP TABLE "services"`);
        await queryRunner.query(`DROP TABLE "clients"`);
        await queryRunner.query(`DROP TABLE "barbers"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TYPE "notifications_status_enum"`);
        await queryRunner.query(`DROP TYPE "notifications_type_enum"`);
        await queryRunner.query(`DROP TYPE "queue_entries_status_enum"`);
        await queryRunner.query(`DROP TYPE "bookings_status_enum"`);
        await queryRunner.query(`DROP TYPE "users_role_enum"`);
    }
}