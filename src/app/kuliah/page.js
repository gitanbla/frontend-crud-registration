import { getKuliah } from '../../lib/api';
import KuliahTable from '../../components/KuliahTable';

export default async function KuliahPage() {
  const data = await getKuliah();
  
  return (
    <div style={{
      height: 'calc(100vh - 60px)',
      width: '100%',
      backgroundImage: "url('/12.png')", 
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '40px 20px',
      fontFamily: 'Arial, sans-serif',
      boxSizing: 'border-box',
      overflow: 'hidden',
      position: 'relative'
    }}>
      
      <div style={{
        maxWidth: '1200px', 
        width: '100%',
        backgroundColor: 'rgba(230, 204, 178, 0.9)',
        padding: '30px', 
        borderRadius: '15px', 
        boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
        border: '1px solid rgba(255,255,255,0.2)',
        boxSizing: 'border-box',
        overflowX: 'auto' 
      }}>
        
        <h2 style={{ 
          color: '#292322', 
          marginBottom: '25px', 
          textAlign: 'center',
          textTransform: 'uppercase',
          fontWeight: 'bold',
          letterSpacing: '2px'
        }}>
          DATA PENDAFTAR
        </h2>
        
        <KuliahTable data={data} />
        
      </div>
    </div>
  );
}