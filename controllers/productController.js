import prisma from "../lib/prisma.js";

export const createProduct = async (req, res) => {
    const { user_name, password, name, role } = req.body
    try {
        const product = await prisma.product.create({
            data: {
                user_name,
                password,
                name,
                role
            }
        });
        res.status(201).json(product)
    }
    catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

export const updateProduct = async (req, res) => {
    const { id } = req.params
    const { user_name, password, name, role } = req.body
    try {
        const product = await prisma.product.update({
            where: { id: Number(id) },
            data: {
                user_name,
                password,
                name,
                role
            }
        })
        res.status(201).json(product)
    } catch (error) {
        console.error("Error creating product:", error)
        res.status(500).json({ error: "Internal server error" })
    }
}