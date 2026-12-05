import { MigrationInterface, QueryRunner } from 'typeorm';

export class CaseInsensitiveUserEmail1796429000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1 FROM "user_entity"
          GROUP BY LOWER("email")
          HAVING COUNT(*) > 1
        ) THEN
          RAISE EXCEPTION 'Case-insensitive email migration blocked: resolve accounts whose emails differ only by case before retrying';
        END IF;
      END $$;
    `);
    await queryRunner.query(
      'CREATE UNIQUE INDEX "UQ_user_entity_email_lower" ON "user_entity" (LOWER("email"))',
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP INDEX "UQ_user_entity_email_lower"');
  }
}
