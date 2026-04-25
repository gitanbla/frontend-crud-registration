export default function HomePage() {
  return (
    <div style={{
      // Kurangi 100vh dengan perkiraan tinggi Navbar/spacer Anda (misal 60px)
      minHeight: 'calc(100vh - 60px)', 
      width: '100%',
      backgroundImage: "url('/12.png')", 
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center', 
      fontFamily: 'Arial, sans-serif',
      padding: '20px',
      boxSizing: 'border-box',
      overflow: 'hidden' // Tambahkan ini untuk benar-benar mengunci scroll jika ada elemen yang melebar
    }}>
      
      <div style={{
        maxWidth: '800px', 
        width: '100%',
        backgroundColor: 'rgba(230, 204, 178, 0.85)', 
        padding: '60px 40px', 
        borderRadius: '15px', 
        boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
        border: '1px solid rgba(255,255,255,0.2)',
        textAlign: 'center',
        boxSizing: 'border-box'
      }}>
        
        <h1 style={{ 
          color: '#292322', 
          marginBottom: '20px', 
          textTransform: 'uppercase',
          fontWeight: 'bold',
          letterSpacing: '1px',
          fontSize: '28px',
          lineHeight: '1.4'
        }}>
          Selamat Datang di Portal Pendaftaran
          <br />
          Universitas Islam Negeri Surabaya
        </h1>
        
        <p style={{
          color: '#4a3b32',
          fontSize: '18px',
          fontWeight: '500',
          margin: 0,
          letterSpacing: '0.5px'
        }}>
          Segera daftarkan diri anda dan menjadi bagian dari UINSA!
        </p>
        
      </div>
    </div>
  );
}