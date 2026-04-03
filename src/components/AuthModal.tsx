'use client';
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { signIn } from "next-auth/react";

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    type: 'login' | 'register';
    onToggle: () => void;
}

export default function AuthModal({ isOpen, onClose, type, onToggle }: AuthModalProps) {
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            window.addEventListener('keydown', handleEsc);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            window.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = 'unset';
        }
    }, [isOpen, onClose]);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    async function handlerSubmit (e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (type === 'login') {
            const res = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });

            if (res?.error) return toast.error("Invalid email or password!");

            toast.success("Welcome back!");
            onClose();
        } else {
            try {
            const res = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await res.json();

            if (res.ok) {
                onClose();
                toast.success("Account created! You can now sign in.")
            } else {
                toast.error(data.error || "Registration failed");
            }
        } catch (e) {
            toast.error("Connection error. Try again later.")
        }}
    };


    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 z-0 bg-black/60 backdrop-blur-sm"
                onClick = { onClose } >    
            </div>
            
            <div className="relative z-10 bg-gray-900 border border-gray-800 w-full max-w-sm p-6 rounded-3xl shadow-2xl flex flex-col items-center">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition">
                    ✕
                </button>

                <h2 className="text-2xl font-bold text-white mb-6 text-center">
                    {type === 'login' ? 'Welcome Back' : 'Create Account'}
                </h2>

                <form
                    className="w-full space-y-4 flex flex-col items-center"
                    onSubmit={handlerSubmit}
                >
                    <input 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        type="email" 
                        placeholder="Email Address" 
                        className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3 text-white focus:outline-none focus:border-blue-500 transition"
                        required
                    />
                    <input 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        type="password" 
                        placeholder="Password" 
                        className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3 text-white focus:outline-none focus:border-blue-500 transition"
                        required
                    />
    
                    <button
                        className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-blue-900/30"
                        type="submit"
                        onClick={()=> console.log("Clicked!!!")}
                    >
                        {type === 'login' ? 'Sign In' : 'Sign Up'}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm">
                    <span className="text-gray-400">
                        {type ==='login' ? 'Don`t have an account?': 'Already have an account?'}
                    </span>
                    <button
                        onClick={onToggle}
                        className="ml-2 z-[100] text-blue-500 hover:text-blue-400 font-semibold transition"
                    >
                        {type ==='login' ?'Sign Up' : 'Sign In'}
                    </button>
                </div>
  
                <p className="text-gray-500 text-xs mt-4">
                    By continuing, you agree to our Terms
                </p>
            </div>
        </div>
    )
}