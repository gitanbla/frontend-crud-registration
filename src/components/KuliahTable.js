'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { deleteKuliah } from '../lib/api';

export default function KuliahTable({ data }) {
  const router = useRouter();
  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

  async function handleDelete(id) {
    if (!window.confirm('Yakin ingin menghapus data ini?')) return;
    try {
      await deleteKuliah(id);
      alert('Data berhasil dihapus');
      router.refresh();
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div style={{ overflowX: 'auto', fontFamily: 'sans-serif' }}>
      
      <table className="tabel-krem">
        <thead>
          <tr>
            <th>Foto</th>
            <th>Nama</th>
            <th>Tempat, Tgl Lahir</th>
            <th>L/P</th>
            <th>Agama</th>
            <th>No. HP</th>
            <th>Hobi</th>
            <th>Cita-cita</th>
            <th>Provinsi</th>
            <th>Kab/Kota</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={item.id}>
              <td>
                {item.foto ? (
                  <img 
                    src={`${BACKEND_URL}/uploads/${item.foto}`} 
                    alt="Foto" 
                    style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #8B4513' }} 
                  />
                ) : (
                  <span style={{ color: '#5D2906', fontStyle: 'italic', fontSize: '12px' }}>No Foto</span>
                )}
              </td>
              <td style={{ fontWeight: 'bold' }}>{item.nama}</td>
              <td>
                {item.tempatlahir}, <br/>
                <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#5D2906' }}>
                  {item.tanggallahir ? item.tanggallahir.substring(0, 10) : ''}
                </span>
              </td>
              <td>{item.jk == '1' ? 'L' : item.jk == '2' ? 'P' : item.jk}</td>
              <td>{item.agama}</td>
              <td>{item.telepon}</td>
              <td>{item.hobi}</td>
              <td>{item.citacita}</td>
              <td>{item.nama_provinsi}</td>
              <td>{item.nama_kabkota}</td>
              
              <td>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  <Link href={`/kuliah/edit/${item.id}`} className="btn-edit" style={{ textDecoration: 'none', textAlign: 'center', boxSizing: 'border-box' }}>
                    Edit
                  </Link>
                  <button onClick={() => handleDelete(item.id)} className="btn-hapus">
                    Hapus
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <style>{`
        .tabel-krem {
          width: 100%;
          min-width: 1000px;
          border-collapse: collapse;
          margin-top: 10px;
        }
        
        .tabel-krem th {
          background-color: #a5714d;
          color: white;
          padding: 15px 10px;
          text-align: center !important;
          border: 1px solid #5D2906;
          font-size: 14px;
        }
        
        .tabel-krem td {
          padding: 12px 10px;
          border: 1px solid #c99c75;
          text-align: center;
          color: #292322;
          vertical-align: middle;
        }

        .tabel-krem tbody tr:nth-child(odd) {
          background-color: #E6CCB2; 
        }
        .tabel-krem tbody tr:nth-child(even) {
          background-color: rgba(212, 163, 115, 0.4); 
        }
        
        /* Efek Hover baris tabel (Opsional biar keren) */
        .tabel-krem tbody tr:hover {
          background-color: rgba(173, 129, 84, 0.4); 
        }

        .btn-edit {
          background-color: #D4A373; 
          color: #292322;
          border: 1px solid #8B4513;
          padding: 6px 12px;
          border-radius: 5px;
          cursor: pointer;
          font-weight: bold;
          width: 100%;
          transition: 0.2s;
        }
        
        .btn-edit:hover {
          background-color: #E6CCB2;
        }

        .btn-hapus {
          background-color: #7a4724; 
          color: white;
          border: none;
          padding: 6px 12px;
          border-radius: 5px;
          cursor: pointer;
          font-weight: bold;
          width: 100%;
          transition: 0.2s;
        }
        
        .btn-hapus:hover {
          background-color: #d1a483;
        }
      `}</style>
    </div>
  );
}