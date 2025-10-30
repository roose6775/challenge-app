import express from "express";
import router from "./routes";
import globalErrorHandler from "./middleware/errorHandler";

export const app = express();

app.use(express.json());

app.use("/api", router);

app.get("/", (_req, res) => {
  res.send("API is running");
});

app.use(globalErrorHandler);
