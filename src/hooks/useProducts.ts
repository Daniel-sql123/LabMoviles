import { useEffect, useState } from 'react';
import type { Product } from '../interfaces/reponseApi';
import { loadProducts } from '../actions/load-product';

function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProducts()
      .then((data) => {
        setProducts(data);
        setError(null);
      })
      .catch((err) => {
        console.error('Error:', err);
        setError('No se pudieron cargar los productos');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return { products, loading, error };
}

export default useProducts;