import { useState } from 'react';
import useProducts from '../hooks/useProducts';
import type { Product } from '../interfaces/reponseApi';
import Loading from './Loading';
import Card from './Card';
import ModalDetail from './ModalDetail';

const categoryNames: Record<string, string> = {
  all: "Todas las categorías",
  electronics: "Electrónica",
  jewelery: "Joyería",
  "men's clothing": "Ropa de Hombre",
  "women's clothing": "Ropa de Mujer"
};

const ProductList = () => {
  const { products, loading, error } = useProducts();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; 

  if (loading) return <Loading />;
  if (error) return <div style={{ padding: '20px', color: 'red' }}>Error: {error}</div>;

  const categories = ["all", ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentItems = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage, 
    currentPage * itemsPerPage
  );

  return (
    <div style={{ backgroundColor: '#f9fafb', minHeight: '100vh', paddingBottom: '50px' }}>
      <nav style={{
        background: 'linear-gradient(to right, #2196f3, #94a3b8)',
        padding: '15px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: 'white',
        boxShadow: '0 4px 6px rgba(48, 125, 197, 0.88)',
        flexWrap: 'wrap', gap: '10px'
      }}>
        <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Mi Tienda</span>
        <div style={{ display: 'flex', gap: '10px' }}>
          <select 
            value={category}
            onChange={(e) => { setCategory(e.target.value); setCurrentPage(1); }}
            style={{ padding: '8px', borderRadius: '5px', border: 'none', outline: 'none' }}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{categoryNames[cat] || cat}</option>
            ))}
          </select>
          <input 
            type="text" 
            placeholder="Buscar..." 
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
            style={{ padding: '8px', borderRadius: '5px', border: 'none', width: '180px' }}
          />
        </div>
      </nav>

      <h1 style={{ textAlign: 'center', margin: '30px 0', color: '#2196f3' }}>Catálogo</h1>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', padding: '0 20px' }}>
        {currentItems.length > 0 ? (
          currentItems.map((product) => (
            <Card key={product.id} product={product} onClick={() => setSelectedProduct(product)} />
          ))
        ) : (
          <h3 style={{ color: '#6b7280' }}>No hay resultados</h3>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '40px', alignItems: 'center' }}>
        <button 
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          style={{
            backgroundColor: currentPage === 1 ? '#94a3b8' : '#2196f3',
            color: 'white',
            padding: '10px 24px',
            borderRadius: '8px',
            border: 'none',
            fontWeight: 'bold',
            cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
            boxShadow: '0 4px 6px rgba(33, 150, 243, 0.3)',
            textTransform: 'uppercase'
          }}
        >
          Anterior
        </button>

        <span style={{ color: '#1f2937', fontWeight: 'bold' }}> {currentPage} de {totalPages || 1} </span>

        <button 
          disabled={currentPage === totalPages || totalPages === 0}
          onClick={() => setCurrentPage(currentPage + 1)}
          style={{
            backgroundColor: (currentPage === totalPages || totalPages === 0) ? '#94a3b8' : '#2196f3',
            color: 'white',
            padding: '10px 24px',
            borderRadius: '8px',
            border: 'none',
            fontWeight: 'bold',
            cursor: (currentPage === totalPages || totalPages === 0) ? 'not-allowed' : 'pointer',
            boxShadow: '0 4px 6px rgba(33, 150, 243, 0.3)',
            textTransform: 'uppercase'
          }}
        >
          Siguiente
        </button>
      </div>

      <ModalDetail product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
};

export default ProductList;
