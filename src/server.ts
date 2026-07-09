import express from "express";
import productRoutes from "./controllers/productController";
import orderRoutes from "./controllers/orderController";
import userRoutes from "./controllers/userController";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/products", productRoutes);
app.use("/orders", orderRoutes);
app.use("/users", userRoutes);

app.get("/", (req, res) => {
    res.send("Order Management API is running");
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});