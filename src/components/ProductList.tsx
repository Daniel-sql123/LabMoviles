import { useState } from 'react';
import useProducts from '../hooks/useProducts';
import type { Product } from '../interfaces/reponseApi';
import Loading from './Loading';
import Card from './Card';
import ModalDetail from './ModalDetail';

const ProductList = () => {
  const { products, loading, error } = useProducts();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <div style={{ padding: '20px', color: 'red' }}>Error: {error}</div>;
  }

  return (
    <div>
      <h1 style={{ textAlign: 'center', margin: '30px 0', color: 'black' }}>Productos</h1>
      
      <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        justifyContent: 'center',
        padding: '20px' 
      }}>
        {products.map((product) => (
          <Card 
            key={product.id} 
            product={product} 
            onClick={() => setSelectedProduct(product)} 
          />
        ))}
      </div>

      <ModalDetail 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </div>
  );
};

export default ProductList;