import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateAchievements1707312831563 implements MigrationInterface {
    name = 'UpdateAchievements1707312831563'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "achievements" ALTER COLUMN "grade" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "achievements" ALTER COLUMN "first_choice_label" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "achievements" ALTER COLUMN "first_choice_bonus" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "achievements" ALTER COLUMN "first_choice_bonus_impact" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "achievements" ALTER COLUMN "second_choice_label" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "achievements" ALTER COLUMN "second_choice_bonus" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "achievements" ALTER COLUMN "second_choice_bonus_impact" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "achievements" ALTER COLUMN "second_choice_bonus_impact" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "achievements" ALTER COLUMN "second_choice_bonus" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "achievements" ALTER COLUMN "second_choice_label" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "achievements" ALTER COLUMN "first_choice_bonus_impact" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "achievements" ALTER COLUMN "first_choice_bonus" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "achievements" ALTER COLUMN "first_choice_label" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "achievements" ALTER COLUMN "grade" SET DEFAULT 'low'`);
    }

}
