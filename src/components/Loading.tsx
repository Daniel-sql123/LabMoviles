const Loading = () => {
  return (
    <div style={{ 
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'white',
      zIndex: 9999
    }}>
      <h2 style={{ color: 'black' }}>Cargando productos...</h2>
    </div>
  );
};

export default Loading;