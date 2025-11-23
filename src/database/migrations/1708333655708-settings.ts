import { MigrationInterface, QueryRunner } from "typeorm";

export class Settings1708333655708 implements MigrationInterface {
    name = 'Settings1708333655708'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "settings" ("name" character varying NOT NULL, "enabled" boolean NOT NULL, CONSTRAINT "PK_ca7857276d2a30f4dcfa0e42cd4" PRIMARY KEY ("name"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "settings"`);
    }

}
