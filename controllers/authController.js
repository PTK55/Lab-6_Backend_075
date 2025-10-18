import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../lib/prisma.js";

export const register = async (req, res) => {
    const { user_name, password, name } = req.body;
    try {
        const hashed = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: { user_name, password: hashed, name, role: "USER" },
            select: { id: true, user_name: true, name: true, role: true, createdAt: true },
        });
        res.status(201).json({ message: "User registered", user });
    } catch (err) {
        res.status(400).send(err.message);
    }
};

export const login = async (req, res) => {
    const { user_name, password } = req.body ?? {};
    if (!user_name || !password) {
        return res.status(400).json({ message: "user_name & password are required" });
    }
    try {
        const user = await prisma.user.findUnique({
            where: { user_name },
            select: { id: true, user_name: true, password: true, role: true },
        });
        if (!user) return res.status(400).json({ message: "User not found" });

        const ok = await bcrypt.compare(password, user.password);
        if (!ok) return res.status(400).json({ message: "Invalid credentials" });

        const payload = { userId: user.id, username: user.user_name, role: user.role };
        const accessToken = jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "15m" });
        const refreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, { expiresIn: "7d" });

        return res.json({ accessToken, refreshToken });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

export const refresh = async (req, res) => {
    const { token } = req.body;
    if (!token) return res.sendStatus(401);
    
    jwt.verify(token, process.env.REFRESH_TOKEN_SECRET, (err, decodedUser) => {
        if (err) return res.sendStatus(403);

        const payload = { userId: decodedUser.userId, username: decodedUser.username, role: decodedUser.role };
        const accessToken = jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "15m" });
        res.json({ accessToken });
    });
};