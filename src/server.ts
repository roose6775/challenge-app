import { app } from "./app";
import dotenv from "dotenv";

if (process.env.NODE_ENV !== "production") {
  dotenv.config();
}

const port = 3000;
app.listen(port, () =>
  console.log(`Server is running on http://localhost:${port}`)
);
