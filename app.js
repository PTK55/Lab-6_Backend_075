import authRoutes from "./routes/auth.js";

app.use("/api/auth", authRoutes);


import productRoutes from "./routes/products.js";

app.use("/api/products", productRoutes);