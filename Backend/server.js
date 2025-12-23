const express = require("express");
const app = express();
const connectDB = require("./src/config/db");
const cors = require('cors');
const path = require("path");
app.use(cors());


connectDB();

app.use("/images", express.static(path.join(__dirname, "images")));

app.use(express.json());

app.get("/", (req, res) => res.send("API is running..."));


app.use("/api/auth", require("./src/routes/authRoutes"));
app.use("/api/categories", require("./src/routes/categoryRoutes"));
app.use("/api/products", require("./src/routes/productRoutes"));
app.use("/uploads", express.static("uploads"));
app.use("/api/cart",require("./src/routes/cartRoutes"));
app.use("/api/admin",require("./src/routes/adminRoutes"));
app.use("/api/orders",require("./src/routes/orderRoutes"));


const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));