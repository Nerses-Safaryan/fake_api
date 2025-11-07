'use client';
import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useProducts } from "@/context/ProductContext";

export function Product() {
    const { products, loading, error, handleAddToCart } = useProducts();
    const [page, setPage] = useState(1);
    const itemsPerPage = 6;
    const totalPages = Math.ceil(products.length / itemsPerPage);

    const pagesArr = [];
    for (let i = 1; i <= totalPages; i++) pagesArr.push(i);

    const currentProducts = useMemo(() => {
        const start = (page - 1) * itemsPerPage;
        return products.slice(start, start + itemsPerPage)
    }, [page, products]);

    const prev = () => {
        setPage(prev => Math.max(1, prev - 1))
    };

    const next = () => {
        setPage(prev => Math.min(prev + 1, totalPages))
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p className="text-red-500">Error: {error}</p>;

    return (
        <div className="container mx-auto p-4 mt-6">
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {currentProducts.map((product) => (
                    <li
                        key={product.id}
                        className="flex flex-col justify-center items-center shadow-2xl p-4 rounded-2xl hover:shadow-lg transition-shadow duration-200"
                    >
                        <Link href={`/products/${product.id}`}>
                            <Image
                                src={product.image}
                                alt={product.title}
                                width={300}
                                height={300}
                                priority
                                style={{
                                    objectFit: 'contain',
                                    width: '100%',
                                    height: '300px',
                                }}
                            />
                            <div className="italic text-xl mt-2">{product.title}</div>
                            <div className="font-bold text-gray-700">
                                Price: ${product.price}
                            </div>

                            {product.rating && (
                                <div className="text-sm text-gray-500">
                                    ⭐ {product.rating.rate} / ({product.rating.count})
                                </div>
                            )}

                        </Link>
                        <button
                            className='w-full bg-gradient-to-r from-blue-900 to-blue-300  text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors mt-4 cursor-pointer'
                            onClick={() => handleAddToCart(product)}
                        >
                            Add to Cart
                        </button>
                    </li>
                ))}
            </ul>

            {pagesArr.length > 0 && (
                <div className="flex justify-center w-full p-8 text-2xl text-gray-800">
                    <button
                        onClick={prev}
                        disabled={page === 1}
                        className=" cursor-pointer disabled:text-gray-200 disabled:cursor-not-allowed"
                    >{'<'}</button>
                    {pagesArr.map(p => <button
                        key={p}
                        className={p === page ? " cursor-pointer px-3 border-2 border-gray-400 rounded-full bg-gray-50" : 'cursor-pointer p-1'}
                        onClick={() => setPage(p)}
                    >
                        {p}
                    </button>)}
                    <button
                        onClick={next}
                        disabled={page === totalPages}
                        className=" cursor-pointer disabled:text-gray-200 disabled:cursor-not-allowed"
                    >{'>'}</button>
                </div>
            )}
        </div>
    )
}