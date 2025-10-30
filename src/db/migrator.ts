import { Umzug, SequelizeStorage } from "umzug";
import sequelize from "./sequelize";

async function connectAndMigrate() {
  const umzug = new Umzug({
    migrations: { glob: "src/db/migrations/*.ts" },
    context: sequelize.getQueryInterface(),
    storage: new SequelizeStorage({ sequelize }),
    logger: console,
  });

  await umzug.up();

  console.log("All migrations executed");
}

connectAndMigrate().catch((error) => {
  console.error("Migration failed", error);
  process.exit(1);
});
