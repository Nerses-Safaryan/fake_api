'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Product, ProductContextType, Order } from "@/types";

const ProductContext = createContext<ProductContextType | undefined>({
    products: [],
    loading: false,
    error: '',
    orders: [],
    handleAddToCart: () => { },
    handleIncrease: () => { },
    handleDecrease: () => { },
    handleRemove: () => { },
    clearCart: () => { }
});

export function ProductProvider({ children }: { children: ReactNode }) {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [orders, setOrders] = useState<Order[]>([]);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            setError(null);

            const res = await fetch('https://fakestoreapi.com/products');
            if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);

            const data = await res.json();
            setProducts(data);

            console.log(data);

        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Unknown error occurred');
        } finally {
            setLoading(false);
        }
    };

    const handleAddToCart = (product: Product) => {
        const existingOrder = orders.find((order: Order) => order.id === product.id);

        if (existingOrder) {
            setOrders((prev: Order[]) =>
                prev.map((order: Order) =>
                    order.id === product.id
                        ? { ...order, quantity: order.quantity + 1 }
                        : order
                )
            );

        } else {
            setOrders((prev: Order[]) => [...prev, { ...product, quantity: 1 }]);
        }
    };

    const handleIncrease = (id: number) => {
        setOrders(prev =>
            prev.map(item =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    };

    const handleDecrease = (id: number) => {
        setOrders(prev =>
            prev
                .map(item => {
                    if (item.id === id) item.quantity = item.quantity <= 1 ? 1 : item.quantity - 1;
                    return item;
                }
                )
        );
    };

    const handleRemove = (id: number) => {
        setOrders(prev => prev.filter(item => item.id !== id));
    };

    const clearCart = () => {
        setOrders([]);
    };

    useEffect(() => {
        fetchProducts();
    }, [])

    return (
        <ProductContext.Provider value={{
            products,
            loading,
            error,
            orders,
            handleAddToCart,
            handleIncrease,
            handleDecrease,
            handleRemove,
            clearCart
        }}>
            {children}
        </ProductContext.Provider>
    )
}

export function useProducts(): ProductContextType {
    const context = useContext(ProductContext);
    if (!context) throw new Error('useProducts must be used within a ProductProvider');
    return context;
}

