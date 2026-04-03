import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { NextResponse } from "next/server";
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
    try {
        await connectDB();
        const {email, password} = await req.json();
        const existingUser = await User.findOne({ email });
        if (existingUser) return NextResponse.json({ error: "User already exists." }, { status: 400 });
        if (password.length < 8 || !password) return NextResponse.json({ error: "Password too short." }, { status: 400 });
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({ email, password: hashedPassword })
        return NextResponse.json({message: 'User created'}, { status: 201 });
    } catch (e) {
        return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
    }
}