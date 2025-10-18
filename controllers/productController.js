import prisma from "../lib/prisma.js";

export const getProducts = async (req, res) => {
    const userId = req.user.userId;
    try {
        const products = await prisma.product.findMany({
            where: { userId: userId },
        });
        res.status(200).json(products);
    } catch (err) {
        console.error("Error in getProducts:", err);
        return res.status(500).json({ message: err.message });
    }
};

export const getProduct = async (req, res) => {
    const { id } = req.params;
    const userId = req.user.userId;
    try {
        const product = await prisma.product.findFirst({
            where: { id: Number(id), userId: userId },
        });
        if (!product) {
            return res.status(404).json({ message: "Product not found or you don't have permission" });
        }
        res.status(200).json(product);
    } catch (err) {
        console.error("Error in getProduct:", err);
        return res.status(500).json({ message: err.message });
    }
};

export const addProduct = async (req, res) => {
    const { product_name, product_type, price, unit } = req.body;
    const userId = req.user.userId;
    try {
        const product = await prisma.product.create({
            data: {
                product_name,
                product_type,
                price: Number(price),
                unit: parseInt(unit),
                userId: userId,
            },
        });
        res.status(201).json({ message: "Product added successfully", product });
    } catch (err) {
        console.error("Error in addProduct:", err);
        return res.status(500).json({ message: err.message });
    }
};

export const updateProduct = async (req, res) => {
    const { id } = req.params;
    const userId = req.user.userId;
    const { product_name, product_type, price, unit } = req.body;
    try {
        const result = await prisma.product.updateMany({
            where: { id: Number(id), userId: userId },
            data: { product_name, product_type, price: Number(price), unit: parseInt(unit) },
        });

        if (result.count === 0) {
             return res.status(404).json({ message: "Product not found or you don't have permission" });
        }
        
        const updatedProduct = await prisma.product.findUnique({ where: {id: Number(id) }});
        res.status(200).json({ message: "Product updated successfully", product: updatedProduct });
    } catch (err) {
        console.error("Error in updateProduct:", err);
        return res.status(500).json({ message: err.message });
    }
};

export const deleteProduct = async (req, res) => {
    const { id } = req.params;
    const userId = req.user.userId;
    try {
        const result = await prisma.product.deleteMany({
            where: { id: Number(id), userId: userId },
        });

        if (result.count === 0) {
            return res.status(404).json({ message: "Product not found or you don't have permission" });
        }
        res.status(200).json({ message: "Product deleted successfully" });
    } catch (err) {
        console.error("Error in deleteProduct:", err);
        return res.status(500).json({ message: err.message });
    }
};