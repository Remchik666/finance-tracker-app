import connectDB from "@/lib/mongodb";
import Transaction from "@/models/Transaction";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        await connectDB();
        const body = await req.json();
        const newTransaction = await Transaction.create(body);
        return NextResponse.json(newTransaction, { status: 201 });
    } catch (e) {
        return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
    }
}

export async function GET() {
    try {
        await connectDB();
        const transactions = await Transaction.find().sort({ createdAt: -1 })
        return NextResponse.json(transactions, { status: 200 });
    } catch (e) {
        return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
    }
}