
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1 className='text-center text-3xl font-bold text-fuchsia-800 shadow-2xl shadow-fuchsia-900 p-6'>Welcome To The Store</h1>
      <div className='flex justify-around items-center'>
        <div>
          <button className='text-center text-3xl py-8 px-4 uppercase cursor-pointer text-gray-700'>
            <Link href="/products">
              Product
            </Link>
          </button>
        </div>
      </div>
    </div>
  );
}
