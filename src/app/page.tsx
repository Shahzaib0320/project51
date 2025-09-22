import Navbar from './components/Navbar';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section
        className="relative h-[85vh] bg-cover bg-center flex items-center justify-center text-white"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1606813902914-1833df8cb9de?auto=format&fit=crop&w=1600&q=80')`,
        }}
      >
        <div className="bg-black bg-opacity-50 absolute inset-0"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Discover the Latest Tech
          </h1>
          <p className="text-lg md:text-xl mb-6">
            Top quality gadgets at unbeatable prices — only at MyShop
          </p>
          <Link
            href="/products"
            className="inline-block bg-blue-600 hover:bg-blue-700 transition text-white font-semibold px-6 py-3 rounded"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-semibold mb-4">Why Shop With Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 text-gray-700">
          <div>
            <h3 className="text-xl font-bold mb-2">Free Shipping</h3>
            <p>On all orders over $50</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">24/7 Support</h3>
            <p>We’re always here to help</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">Secure Payments</h3>
            <p>100% secure payment process</p>
          </div>
        </div>
      </section>
    </main>
  );
}
