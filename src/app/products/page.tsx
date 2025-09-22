import Navbar from '../components/Navbar';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const ProductsPage = () => {
  return (
    <main>
      <Navbar />
      <section className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">All Products</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
};

export default ProductsPage;
