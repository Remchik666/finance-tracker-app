'use client'

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "react-hot-toast";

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
    const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all');

    const deleteMutation = useMutation({
        mutationFn: async (_id: string) => {
            const res = await fetch(`/api/transactions/${_id}`, {
                method: 'DELETE',
            });
        
            if (!res.ok) {
                throw new Error();
            }

            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['transactions'] });
            toast.success("Transaction deleted successfully.")
        },
        onError: () => {
            return toast.error('Something went wrong!')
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
            queryClient.invalidateQueries({ queryKey: ['transactions'] });
            toast.success('Transaction updated successfully!')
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
    
    const filteredTransactions = transaction.filter((item) => {
        if (filter === 'all') return true;
        return item.type === filter;
    })
    
    return (
    <div className="max-w-md mx-auto p-4">
            <h2 className="text-xl font-bold mb-4 text-white">My Transactions</h2>
            
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 rounded-2xl mb-6 text-white shadow-lg">
            <p className="text-sm opacity-80">Overall balance</p>
            <h1 className="text-3xl font-bold">{totalBalance.toLocaleString()}</h1>
            </div>
            
            <div className="flex gap-2 mb-6 bg-gray-800 p-1 rounded-xl">
    {(['all', 'income', 'expense'] as const).map((type) => (
        <button
            key={type}
            onClick={() => setFilter(type)}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                filter === type 
                ? 'bg-blue-600 text-white shadow-lg' 
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
        >
            {type.charAt(0).toUpperCase() + type.slice(1)}
        </button>
    ))}
</div>
        
        {filteredTransactions.map((item) => (
            <div className="bg-gray-800 p-4 mb-3 rounded-xl flex justify-between items-center shadow-md" key={item._id}>
                <span className="text-gray-200">{item.category}</span>
                {item._id === editId ? (
  <div className="flex gap-2 items-center">
    <input 
      className="bg-gray-700 text-white p-1 w-20 rounded border border-blue-500"
      value={tempAmount}
      onChange={(e) => setTempAmount(Number(e.target.value))}
    />
    <button onClick={() => saveEdit(item._id)} className="hover:scale-120 transition">✅</button>
    <button onClick={() => setEditId(null)} className="hover:scale-120 transition">❌</button>
  </div>
) : (
  <div className="flex items-center gap-4">
    <span className={`font-bold ${item.type === 'expense' ? 'text-red-400' : 'text-green-400'}`}>
        {item.type === 'expense' ? '-' : '+'} {item.amount.toLocaleString()}
    </span>
    
    <button 
      onClick={() => startEdit(item)}
      className="text-gray-400 hover:text-blue-400 transition"
      title="Edit"
    >
      🔄
    </button>
    
    <button 
      onClick={() => {
         deleteMutation.mutate(item._id)
      }}
      className="text-gray-400 hover:text-red-500 transition"
      disabled={deleteMutation.isPending}
    >
      {deleteMutation.isPending ? '...' : '🗑️'}
    </button>
  </div>
)}
            </div>
        ))}
    </div>
);
}