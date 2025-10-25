function BasicTest() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      backgroundColor: '#f0f8ff',
      fontSize: '2rem'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1>🎉 React is Working!</h1>
        <p>If you can see this, React is running properly.</p>
        <p>Firebase test coming next...</p>
      </div>
    </div>
  );
}

export default BasicTest;