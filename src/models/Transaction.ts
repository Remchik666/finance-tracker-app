import mongoose, { Schema, model, models } from "mongoose";

export interface ITransaction {
    amount: number;
    type: 'income' | 'expense';
    category: string;
    description?: string;
    createdAt: Date;
}

const TransactionSchema = new Schema<ITransaction>({
    amount: {
        type: Number,
        required: [true, 'Введите сумму']
    },

    type: {
        type: String,
        required: true,
        enum: ['income', 'expense']
    },

    category: {
        type: String,
        required: [true, 'Выберите категорию']
    },
    
    description: {
        type: String,
        default: ''
    },

    createdAt: {
        type: Date,
        default: Date.now
    },
});

const Transaction = models.Transaction || model<ITransaction>('Transaction', TransactionSchema);
export default Transaction;