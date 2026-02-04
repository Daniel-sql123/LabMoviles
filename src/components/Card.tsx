import type { Product } from '../interfaces/reponseApi';

interface CardProps {
  product: Product;
  onClick: () => void;
}

const Card = ({ product, onClick }: CardProps) => {
  return (
    <div 
      onClick={onClick}
      style={{ 
        border: '1px solid black', 
        borderRadius: '8px', 
        padding: '15px', 
        margin: '10px', 
        cursor: 'pointer',
        backgroundColor: 'white',
        width: '280px',
        height: '380px',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
      }}
    >
      <img 
        src={product.image} 
        alt={product.title} 
        style={{ 
          width: '100%', 
          height: '180px', 
          objectFit: 'contain',
          marginBottom: '10px'
        }} 
      />
      
      <h3 style={{ 
         margin: '0 0 10px 0', 
        fontSize: '16px', 
        color: 'black',
        height: '50px', 
        overflow: 'hidden',
        display: '-webkit-box',
        WebkitLineClamp: 2,  
        WebkitBoxOrient: 'vertical'
      }}>
        {product.title}
      </h3>
      
      <p style={{ 
        margin: '5px 0', 
        fontSize: '14px', 
        color: 'grey'
      }}>
        <strong>Categoría:</strong> {product.category}
      </p>
      
      <p style={{ 
        marginTop: 'auto', 
        fontSize: '18px', 
        fontWeight: 'bold',
        color: 'green'
      }}>
        <strong>Precio:</strong> ${product.price.toFixed(2)}
      </p>
    </div>
  );
};

export default Card;
