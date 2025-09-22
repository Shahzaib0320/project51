'use client';
import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-black text-white p-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">MyShop</Link>
        <div className="space-x-4">
          <Link href="/products" className="hover:underline">Products</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
