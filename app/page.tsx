export default function Home() {
  return (
    <main style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '2rem',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <h1 style={{ 
        fontSize: '3rem', 
        marginBottom: '1rem',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
      }}>
        🌌 Ciyaar Intelligence
      </h1>
      <p style={{ 
        fontSize: '1.25rem', 
        color: '#666',
        textAlign: 'center',
        maxWidth: '600px',
        marginBottom: '2rem'
      }}>
        Quantum-Neural AI Platform for Complex Problem Solving Across Industries
      </p>
      <div style={{
        padding: '1rem 2rem',
        background: '#f5f5f5',
        borderRadius: '8px',
        color: '#333'
      }}>
        <p style={{ margin: 0 }}>
          ✅ Speed Insights integrated and ready to track performance metrics
        </p>
      </div>
    </main>
  );
}
