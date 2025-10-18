import prisma from "../lib/prisma.js";

// ดึงข้อมูลสินค้าทั้งหมด
export const getProducts = async (req, res) => {
    try {
        const products = await prisma.product.findMany();
        res.status(200).json(products);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// ดึงข้อมูลสินค้าชิ้นเดียว
export const getProduct = async (req, res) => {
    const { id } = req.params;
    try {
        const product = await prisma.product.findUnique({
            where: { id: Number(id) },
        });
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json(product);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// เพิ่มสินค้าใหม่
export const addProduct = async (req, res) => {
    const { product_name, product_type, price, unit } = req.body;
    try {
        const product = await prisma.product.create({
            data: {
                product_name,
                product_type,
                price,
                unit,
            },
        });
        res.status(201).json({ message: "Product added successfully", product });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// อัปเดตข้อมูลสินค้า
export const updateProduct = async (req, res) => {
    const { id } = req.params;
    const { product_name, product_type, price, unit } = req.body;
    try {
        const product = await prisma.product.update({
            where: { id: Number(id) },
            data: {
                product_name,
                product_type,
                price,
                unit,
            },
        });
        res.status(200).json({ message: "Product updated successfully", product });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// ลบสินค้า
export const deleteProduct = async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.product.delete({
            where: { id: Number(id) },
        });
        res.status(200).json({ message: "Product deleted successfully" });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};