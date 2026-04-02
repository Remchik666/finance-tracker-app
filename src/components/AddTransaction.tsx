'use client'

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

type NewTransaction = {
    amount: number;
    category: string;
    type: string;
}

export default function AddTransaction() {
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');
    const [type, setType] = useState('');

    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn: async (newTransaction: NewTransaction) => {
            const res = await fetch('api/transactions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newTransaction)
            });
            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['transactions'] })
            setAmount('');
            setCategory('');
        }
    })

    const handlerSubmit = () => {
        if (!amount || !category) return alert("Заполни все поля!");

        mutation.mutate({
            amount: Number(amount),
            category: category,
            type: type || 'expense'
        })
    }

    return (
        <div className="max-w-md mx-auto p-4">
            <input value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="bg-gray-700 text-white p-2 rounded mb-2 w-full"
                placeholder="Сумма"
            >
            </input>
            <input
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Категория"
                className="bg-gray-700 text-white p-2 rounded mb-2 w-full"
            >
            </input>
            <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="bg-gray-700 text-white p-2 rounded mb-2 w-full"
            >
                <option value="expense">Расход</option>
                <option value="income">Доход</option>
            </select>
            <button 
                onClick={handlerSubmit}
                disabled={mutation.isPending}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full disabled:opacity-50"
            >
                {mutation.isPending ? 'Отправка...' : 'Добавить'}
            </button>
        </div>)
}