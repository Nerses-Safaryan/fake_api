"use client"

import { useProducts } from '@/context/ProductContext';
import { Product } from '@/types';
import Image from 'next/image';


export function ProductDetail({ product }: { product: Product }) {

    const { handleAddToCart } = useProducts();

    return (
        <div className='flex justify-center items-center min-h-screen p-4'>
            <div className='bg-white rounded-lg shadow-2xl overflow-hidden max-w-md w-full m-12'>

                <div className='bg-gradient-to-r from-blue-950 to-gray-400 p-6 text-center mt-9'>
                    <h1 className='text-2xl font-bold text-white'>{product.title}</h1>
                </div>

                <div className='flex justify-center p-6 bg-gray-50'>
                    <div className='h-auto w-64 flex items-center justify-center'>
                        <Image
                            src={product.image}
                            alt={product.title || ''}
                            width={250}
                            height={250}
                            priority
                            quality={100}
                        />
                    </div>
                </div>

                <div className='p-6 space-y-4'>

                    <div className='border-b pb-4'>
                        <p className='text-sm text-gray-600 mb-1'>Description</p>
                        <p className='text-gray-800 text-sm leading-relaxed'>{product.description}</p>
                    </div>

                    <div className='grid grid-cols-2 gap-4'>
                        <div className='bg-blue-50 p-3 rounded-lg'>
                            <p className='text-xs text-gray-600 uppercase tracking-wide'>Category</p>
                            <p className='text-lg font-semibold text-blue-950 capitalize'>{product.category}</p>
                        </div>
                        <div className='bg-green-50 p-3 rounded-lg'>
                            <p className='text-xs text-gray-600 uppercase tracking-wide'>Price</p>
                            <p className='text-lg font-semibold text-green-700'>${product.price}</p>
                        </div>
                    </div>

                    <div className='grid grid-cols-2 gap-4'>
                        <div className='bg-yellow-50 p-3 rounded-lg'>
                            <p className='text-xs text-gray-600 uppercase tracking-wide'>Rating</p>
                            <div className='flex items-center gap-1'>
                                <span className='text-lg font-bold text-yellow-600'>{product.rating?.rate}</span>
                                <span className='text-xs text-gray-600'>⭐</span>
                            </div>
                        </div>
                        <div className='bg-purple-50 p-3 rounded-lg'>
                            <p className='text-xs text-gray-600 uppercase tracking-wide'>Reviews</p>
                            <p className='text-lg font-semibold text-blue-700-700'>{product.rating?.count}</p>
                        </div>
                    </div>

                    <button
                        className='w-full bg-gradient-to-r from-blue-900 to-blue-300  text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors mt-4 cursor-pointer'
                        onClick={() => handleAddToCart(product)}
                    >
                        Add to Cart
                    </button>

                </div>
            </div>
        </div>
    )
}