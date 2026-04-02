'use client'

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

interface Transaction {
    _id: string;
    amount: number;
    type: 'income' | 'expense';
    category: string;
    description?: string;
    createdAt: string;
}

type UpdateTransactionInput = {
    _id: string;
    data: Partial<Transaction>;
}

export default function TransactionList() {
    const { data: transaction = [], isLoading } = useQuery<Transaction[]>({
        queryKey: ['transactions'],
        queryFn: async () => {
            const res = await fetch('api/transactions');
            return res.json();
        }
    })

    const queryClient = useQueryClient();

    const [editId, setEditId] = useState<string | null>(null);
    const [tempAmount, setTempAmount] = useState<number>(0);

    const deleteMutation = useMutation({
        mutationFn: async (_id: string) => {
            const res = await fetch(`/api/transactions/${_id}`, {
                method: 'DELETE',
            });
        
            if (!res.ok) {
                throw new Error('Ошибка при удалении');
            }

            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['transactions'] });
        }
    })

    
    const updateMutation = useMutation({
        mutationFn: async ({ _id, data }: UpdateTransactionInput) => {
            const res = await fetch(`/api/transactions/${_id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            return res.json()
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['transactions']})
        }
    })

   

    const startEdit = (item: Transaction) => {
        setEditId(item._id);
        setTempAmount(item.amount);
    }

    const saveEdit = (id: string) => {
        updateMutation.mutate({
            _id: id,
            data: { amount: tempAmount }
        });
        setEditId(null);
    };

     const totalBalance = transaction.reduce((acc, item) => {
        return item.type === 'income' ? acc + item.amount : acc - item.amount;
    }, 0);
    
    return (
    <div className="max-w-md mx-auto p-4">
            <h2 className="text-xl font-bold mb-4 text-white">Мои транзакции</h2>
            
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 rounded-2xl mb-6 text-white shadow-lg">
            <p className="text-sm opacity-80">Общий баланс</p>
            <h1 className="text-3xl font-bold">{totalBalance.toLocaleString()} ₽</h1>
        </div>
        
        {transaction.map((item) => (
            <div className="bg-gray-800 p-4 mb-3 rounded-xl flex justify-between items-center shadow-md" key={item._id}>
                <span className="text-gray-200">{item.category}</span>
                
                <span className={`font-bold ${item.type === 'expense' ? 'text-red-400' : 'text-green-400'}`}>
                    {item.type === 'expense' ? '-' : '+'} {item.amount} ₽
                </span>
                {item._id === editId ? (
                    <div className="flex gap 2">
                        <input className="bg-gray-700 text-white p-1 w-20 rounded"
                            value={tempAmount}
                            onChange={(e) => setTempAmount(Number(e.target.value))}/>
                            <button onClick={() => { saveEdit(item._id) }}>✅</button>
                            <button onClick={() => { setEditId(null) }}>❌</button>
                    </div>
                ) : (<div className="flex item-center gap-4">
                        <span>{item.amount}</span>    
                        <button onClick={() => startEdit(item)}>🔄</button>
                    </div>
                )}
                <button onClick={() => deleteMutation.mutate(item._id)}>
                    {deleteMutation.isPending ? '...' : '🗑️'}
                </button>
            </div>
        ))}
    </div>
);
}