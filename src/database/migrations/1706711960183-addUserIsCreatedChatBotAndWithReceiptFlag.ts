import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUserIsCreatedChatBotAndWithReceiptFlag1706711960183 implements MigrationInterface {
    name = 'AddUserIsCreatedChatBotAndWithReceiptFlag1706711960183'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "with_receipt" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "users" ADD "is_created_chat_bot" boolean NOT NULL DEFAULT false`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "is_created_chat_bot"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "with_receipt"`);
    }

}
