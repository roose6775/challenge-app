import { Sequelize } from "sequelize";
import dotenv from "dotenv";

if (process.env.NODE_ENV !== "production") {
  dotenv.config();
}

const sequelize = new Sequelize(process.env.POSTGRES_URL!, {
  dialect: "postgres",
  logging: false,
});

export default sequelize;
