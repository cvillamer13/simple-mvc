import cors from "cors";
import express from "express";
import productRoutes from "./routes/productRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "MVC CRUD API is running" });
});

app.use("/api/products", productRoutes);

export default app;
