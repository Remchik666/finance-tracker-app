import Transaction from "@/models/Transaction";
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";



export async function GET(req: Request, { params }: { params: { id: string } }) {
    try {
        await connectDB();
        const { id } = await params;
        const transaction = await Transaction.findById(id);
        if (!transaction) return NextResponse.json({ error: 'Cannot find transaction' }, { status: 404 });
        return NextResponse.json(transaction, { status: 200 });
    } catch (e) {
        return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
    try {
        await connectDB();
        const { id } = await params;
        const transaction = await Transaction.findByIdAndDelete(id);
        if (!transaction) return NextResponse.json({ error: 'Cannot find transaction' }, { status: 404 });
        return NextResponse.json({message: `Transaction with id ${id} deleted`}, { status: 200 });
    } catch (e) {
        return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
    }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
    try {
        await connectDB();
        const { id } = await params;
        const body = await req.json();
        const transaction = await Transaction.findByIdAndUpdate(id, body, {new: true});
        if (!transaction) return NextResponse.json({ error: 'Cannot find transaction' }, { status: 404 });
        return NextResponse.json(transaction, { status: 200 });
    } catch (e) {
        return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
    }
}