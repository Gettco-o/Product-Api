import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddCategoriesAndProductCategory1745533200000 implements MigrationInterface {
  name = 'AddCategoriesAndProductCategory1745533200000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "category" (
        "id" SERIAL NOT NULL,
        "name" character varying NOT NULL,
        "description" character varying,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_category_name" UNIQUE ("name"),
        CONSTRAINT "PK_category_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      ALTER TABLE "product"
      ADD COLUMN IF NOT EXISTS "categoryId" integer
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1
          FROM pg_constraint
          WHERE conname = 'FK_product_category'
        ) THEN
          ALTER TABLE "product"
          ADD CONSTRAINT "FK_product_category"
          FOREIGN KEY ("categoryId") REFERENCES "category"("id")
          ON DELETE RESTRICT
          ON UPDATE NO ACTION;
        END IF;
      END
      $$;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "product"
      DROP CONSTRAINT IF EXISTS "FK_product_category"
    `);

    await queryRunner.query(`
      ALTER TABLE "product"
      DROP COLUMN IF EXISTS "categoryId"
    `);

    await queryRunner.query(`
      DROP TABLE IF EXISTS "category"
    `);
  }
}
