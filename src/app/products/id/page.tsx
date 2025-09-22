import { products } from '../../data/products';
import { notFound } from 'next/navigation';
import Navbar from '../../components/Navbar';
import Image from 'next/image';

interface Props {
  params: {
    id: string;
  };
}

export default function ProductDetailPage({ params }: Props) {
  const productId = parseInt(params.id);
  const product = products.find((p) => p.id === productId);

  if (!product) {
    notFound();
  }

  return (
    <main>
      <Navbar />
      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <Image
            src={product.image}
            alt={product.title}
            width={600}
            height={400}
            className="w-full rounded shadow"
          />
          <div>
            <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
            <p className="text-gray-600 mb-4">{product.description}</p>
            <p className="text-2xl font-semibold text-blue-600 mb-6">${product.price}</p>
            <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition">
              Add to Cart
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
