'use client';
import { useProducts } from "@/context/ProductContext";
import Image from "next/image";

export function Cart() {
    const {orders, handleDecrease, handleIncrease, handleRemove} = useProducts();
    const total = orders.reduce((sum, item) => sum + item.price*item.quantity, 0)

    return (
        <div className="absolute right-8 top-20 bg-white text-black w-96 max-h-[70vh] overflow-auto shadow-2xl shadow-blue-950 rounded-2xl p-4 animate-fadeIn">
         
        <h2 className="text-lg font-bold mb-4">Your Cart</h2>

        {orders.length === 0 ? (
          <p className="text-center text-gray-500">Your cart is empty!</p>
        ) : (<>
               {
                   orders.map(item => (
                      <div
                        key={item.id}
                        className="flex items-center gap-4 mb-4 border-b pb-3"
                      >
                        <Image
                          src={item.image}
                          alt={item.title || ''}
                          width={250}
                          height={250}
                          priority
                          quality={100}
                          className="w-16 h-16 object-contain"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm line-clamp-2">{item.title}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <button
                              onClick={() => handleDecrease(item.id)}
                              className="px-2 py-1 border rounded hover:bg-gray-100"
                              disabled={item.quantity === 1}
                            >
                              −
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              onClick={() => handleIncrease(item.id)}
                              className="px-2 py-1 border rounded hover:bg-gray-100"
                            >
                              +
                            </button>
                          </div>
                          <span> = </span>
                          <p className="text-gray-600 text-sm">
                            ${(item.price * item.quantity).toFixed(3)}
                          </p>                  
                          
                        </div>
                        <button
                          onClick={() => handleRemove(item.id)}
                          className="text-red-500 text-2xl font-bold hover:text-red-700 cursor-pointer"
                        >
                          x
                        </button>
                      </div>
                    ))
               }

               <div>Total: {total.toFixed(3)}</div> 
          </>
        )}
      </div>
    )
}