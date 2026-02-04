
import type { Product } from '../interfaces/reponseApi';

interface ModalDetailProps {
  product: Product | null;
  onClose: () => void;
}

const ModalDetail = ({ product, onClose }: ModalDetailProps) => {
  if (!product) return null;

  return (
    <div 
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        bottom: 0, 
        backgroundColor: 'rgba(0,0,0,0.7)', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        zIndex: 1000 
      }}
      onClick={onClose}
    >
      <div 
        style={{ 
          backgroundColor: 'white', 
          padding: '30px', 
          borderRadius: '10px', 
          maxWidth: '600px', 
          width: '90%',
          maxHeight: '80vh',
          overflow: 'auto'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          style={{ float: 'right', fontSize: '24px', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          ✕
        </button>
        
        <div style={{ display: 'flex', gap: '20px',alignItems: 'center' }}>
          <img 
            src={product.image} 
            alt={product.title} 
            style={{ width: '250px', height: '250px', objectFit: 'contain' }} 
          />
          
          <div style={{ flex: 1 }}>
            <h2 style={{ color: 'gray' }}>{product.title}</h2>
            <p style={{ color: 'green' }}><strong>Categoría:</strong> {product.category}</p>
            <p style={{ color: 'black' }}><strong>Precio:</strong> ${product.price}</p>
            <p style={{ color: 'black' }}><strong>Calificación:</strong> {product.rating.rate} </p>
            <p style={{ color: 'black' }}><strong>Reseñas:</strong> {product.rating.count} </p>
            <p style={{ color: 'black' }}><strong>Descripción:</strong></p>
            <p style={{ color: 'black' }}>{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalDetail;