import { MigrationInterface, QueryRunner } from "typeorm";

export class Initialize1706703313780 implements MigrationInterface {
    name = 'Initialize1706703313780'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."users_team" AS ENUM('druids', 'cyborgs')`);
        await queryRunner.query(`CREATE TYPE "public"."achievement_choice" AS ENUM('first', 'second')`);
        await queryRunner.query(`CREATE TYPE "public"."bonus_impact" AS ENUM('addition', 'multiplication')`);
        await queryRunner.query(`CREATE TABLE "users" ("created_at" TIMESTAMP NOT NULL DEFAULT ('now'::text)::timestamp without time zone, "updated_at" TIMESTAMP NOT NULL DEFAULT ('now'::text)::timestamp without time zone, "vk_id" integer NOT NULL, "first_name" character varying NOT NULL DEFAULT '', "last_name" character varying NOT NULL DEFAULT '', "team" "public"."users_team", "steps" integer NOT NULL DEFAULT '0', "is_start_chat_bot" boolean NOT NULL DEFAULT false, "points" numeric NOT NULL DEFAULT '0', "auto_points" numeric NOT NULL DEFAULT '0', "event_points" numeric NOT NULL DEFAULT '0', "modifier_points" numeric NOT NULL DEFAULT '0', "last_selected_achievements_count" integer NOT NULL DEFAULT '0', CONSTRAINT "PK_233f440ff87f5926e15492cc402" PRIMARY KEY ("vk_id"))`);
        await queryRunner.query(`CREATE TABLE "users_events" ("created_at" TIMESTAMP NOT NULL DEFAULT ('now'::text)::timestamp without time zone, "updated_at" TIMESTAMP NOT NULL DEFAULT ('now'::text)::timestamp without time zone, "user_id" integer NOT NULL, "date" character varying NOT NULL, "bonus" integer NOT NULL, CONSTRAINT "UQ_7e7782f0d1e342f9b9f566d0130" UNIQUE ("user_id", "date"), CONSTRAINT "PK_7e7782f0d1e342f9b9f566d0130" PRIMARY KEY ("user_id", "date"))`);
        await queryRunner.query(`CREATE TABLE "users_achievements" ("created_at" TIMESTAMP NOT NULL DEFAULT ('now'::text)::timestamp without time zone, "updated_at" TIMESTAMP NOT NULL DEFAULT ('now'::text)::timestamp without time zone, "user_id" integer NOT NULL, "achievement_id" character varying NOT NULL, "choice" "public"."achievement_choice", "date" bigint, CONSTRAINT "UQ_8410b902833308433e78c1c35dd" UNIQUE ("achievement_id", "user_id"), CONSTRAINT "PK_8410b902833308433e78c1c35dd" PRIMARY KEY ("user_id", "achievement_id"))`);
        await queryRunner.query(`CREATE TABLE "achievements" ("created_at" TIMESTAMP NOT NULL DEFAULT ('now'::text)::timestamp without time zone, "updated_at" TIMESTAMP NOT NULL DEFAULT ('now'::text)::timestamp without time zone, "id" character varying NOT NULL, "name" character varying NOT NULL, "description" text NOT NULL, "team" "public"."users_team" NOT NULL, "condition" jsonb NOT NULL, "first_choice_label" character varying NOT NULL, "first_choice_bonus" numeric NOT NULL, "first_choice_bonus_impact" "public"."bonus_impact" NOT NULL, "second_choice_label" character varying NOT NULL, "second_choice_bonus" numeric NOT NULL, "second_choice_bonus_impact" "public"."bonus_impact" NOT NULL, "external_id" character varying NOT NULL, CONSTRAINT "UQ_b2d2ec6547a003ee5b43a71dbe3" UNIQUE ("name"), CONSTRAINT "PK_1bc19c37c6249f70186f318d71d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "users_events" ADD CONSTRAINT "FK_eda8e828bc7daa21181b26feca1" FOREIGN KEY ("user_id") REFERENCES "users"("vk_id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "users_events" ADD CONSTRAINT "UQ_7e7782f0d1e342f9b9f566d0130" UNIQUE ("user_id", "date")`);
        await queryRunner.query(`ALTER TABLE "users_achievements" ADD CONSTRAINT "FK_fde59eddcc04579b99788444422" FOREIGN KEY ("user_id") REFERENCES "users"("vk_id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "users_achievements" ADD CONSTRAINT "FK_26dee493f3922e7ab51b6d40116" FOREIGN KEY ("achievement_id") REFERENCES "achievements"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users_events" DROP CONSTRAINT "UQ_7e7782f0d1e342f9b9f566d0130"`);
        await queryRunner.query(`ALTER TABLE "users_events" DROP CONSTRAINT "FK_eda8e828bc7daa21181b26feca1"`);
        await queryRunner.query(`ALTER TABLE "users_achievements" DROP CONSTRAINT "FK_26dee493f3922e7ab51b6d40116"`);
        await queryRunner.query(`ALTER TABLE "users_achievements" DROP CONSTRAINT "FK_fde59eddcc04579b99788444422"`);
        await queryRunner.query(`DROP TABLE "achievements"`);
        await queryRunner.query(`DROP TABLE "users_achievements"`);
        await queryRunner.query(`DROP TABLE "users_events"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TYPE "public"."users_team"`);
        await queryRunner.query(`DROP TYPE "public"."bonus_impact"`);
        await queryRunner.query(`DROP TYPE "public"."achievement_choice"`);
    }

}
