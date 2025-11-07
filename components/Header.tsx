'use client';

import { useState } from 'react';
import { useProducts } from '@/context/ProductContext';
import Link from 'next/link';
import Image from 'next/image';
import CART from '@/public/cart.jpg';
import { Cart } from './Cart';



export function Header() {

    const { orders } = useProducts();

    const [showCart, setShowCart] = useState(false);
    const ordersCount = orders.reduce((acc, item) => acc + item.quantity, 0);



    return (
        <header className="flex justify-between items-center px-10 py-6 bg-blue-950 text-white shadow-md fixed w-full z-50">
            <h1 className="text-2xl font-bold tracking-wide cursor-pointer">
                The Store
            </h1>

            <nav className="flex gap-6 text-lg font-semibold">
                <Link href="/" className="hover:text-blue-200 transition-colors">Home</Link>
                <Link href="/products" className="hover:text-blue-200 transition-colors">Products</Link>
            </nav>

            {/* ----------  Cart Button ---------- */}
            <div
                onClick={() => setShowCart(prev => !prev)}
                className="relative flex items-center gap-2 cursor-pointer hover:text-blue-200 transition-colors"
            >
                <div >
                    <Image
                        src={CART}
                        alt="Cart"
                        width={40}
                        height={40}
                        quality={100}
                        className="object-contain rounded-full"
                    />
                </div>

                {ordersCount > 0 && (
                    <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5">
                        {ordersCount}
                    </span>
                )}
            </div>

            {showCart && <Cart />}




        </header>
    );
}