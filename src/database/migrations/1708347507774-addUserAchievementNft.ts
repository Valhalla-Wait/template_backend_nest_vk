import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUserAchievementNft1708347507774 implements MigrationInterface {
    name = 'AddUserAchievementNft1708347507774'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users_achievements" ADD "nft" boolean NOT NULL DEFAULT false`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users_achievements" DROP COLUMN "nft"`);
    }

}
