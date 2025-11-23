import { MigrationInterface, QueryRunner } from "typeorm";

export class AddAchievementGrade1706709390204 implements MigrationInterface {
    name = 'AddAchievementGrade1706709390204'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."achievement_grade" AS ENUM('low', 'middle', 'high')`);
        await queryRunner.query(`ALTER TABLE "achievements" ADD "grade" "public"."achievement_grade" NOT NULL DEFAULT 'low'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "achievements" DROP COLUMN "grade"`);
        await queryRunner.query(`DROP TYPE "public"."achievement_grade"`);
    }

}
