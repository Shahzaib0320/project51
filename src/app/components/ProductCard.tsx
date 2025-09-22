import { Product } from '../data/products';
import Image from 'next/image';
import Link from 'next/link';

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition duration-200 cursor-pointer">
        <Image
          src={product.image}
          alt={product.title}
          width={300}
          height={200}
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <h2 className="text-lg font-semibold mb-2">{product.title}</h2>
          <p className="text-blue-600 font-bold">${product.price}</p>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
