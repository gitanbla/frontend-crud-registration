'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createKuliah, updateKuliah, getProvinsi, getKabkota } from '../lib/api';

const CustomSelect = ({ name, value, options, onChange, placeholder, disabled }) => {
  const [isOpen, setIsOpen] = useState(false);
  const selected = options.find(opt => opt.value == value);

  return (
    <div 
      className="custom-select-container" 
      tabIndex={0} 
      onBlur={() => setIsOpen(false)}
      style={{ position: 'relative', width: '100%' }}
    >
      <div
        className={`custom-select-header ${disabled ? 'disabled' : ''}`}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        style={{
          width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #8B4513',
          backgroundColor: disabled ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.4)',
          boxSizing: 'border-box', fontSize: '14px', color: '#292322',
          cursor: disabled ? 'not-allowed' : 'pointer', display: 'flex', 
          justifyContent: 'space-between', alignItems: 'center'
        }}
      >
        <span>{selected ? selected.label : placeholder}</span>
        <span style={{ fontSize: '10px' }}>▼</span>
      </div>
      
      {isOpen && !disabled && (
        <ul className="custom-select-options">
          <li
            className="custom-select-item"
            onMouseDown={(e) => { 
              e.preventDefault(); 
              onChange({ target: { name, value: '' } }); 
              setIsOpen(false); 
            }}
          >
            {placeholder}
          </li>
          {options.map(opt => (
            <li
              key={opt.value}
              className={`custom-select-item ${value == opt.value ? 'selected' : ''}`}
              onMouseDown={(e) => { 
                e.preventDefault(); 
                onChange({ target: { name, value: opt.value } }); 
                setIsOpen(false); 
              }}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default function KuliahForm({ initialData = null, isEdit = false }) {
  const router = useRouter();
  
  const [form, setForm] = useState({
    nama: '',
    tempatlahir: '',
    tanggallahir: '',
    agama: '',
    alamat: '',
    telepon: '',
    jk: '',
    hobi: '',
    citacita: '',
    provinsi: '',
    kabkota: ''
  });
  const [fotoFile, setFotoFile] = useState(null);

  const [listProvinsi, setListProvinsi] = useState([]);
  const [listKabkota, setListKabkota] = useState([]);
  const [kabkotaFiltered, setKabkotaFiltered] = useState([]);

  useEffect(() => {
    async function loadData() {
      try {
        setListProvinsi(await getProvinsi());
        setListKabkota(await getKabkota());
      } catch (err) { alert(err.message); }
    }
    loadData();
  }, []);

  useEffect(() => {
    if (initialData) {
      setForm({
        nama: initialData.nama || '',
        tempatlahir: initialData.tempatlahir || '',
        tanggallahir: initialData.tanggallahir ? initialData.tanggallahir.substring(0, 10) : '',
        agama: initialData.agama || '',
        alamat: initialData.alamat || '',
        telepon: initialData.telepon || '',
        jk: initialData.jk || '',
        hobi: initialData.hobi || '',
        citacita: initialData.citacita || '',
        provinsi: initialData.provinsi || '',
        kabkota: initialData.kabkota || ''
      });
    }
  }, [initialData]);

  useEffect(() => {
    if (form.provinsi) {
      const filtered = listKabkota.filter(k => k.id_provinsi === form.provinsi);
      setKabkotaFiltered(filtered);
    } else {
      setKabkotaFiltered([]);
    }
  }, [form.provinsi, listKabkota]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (name === 'provinsi') setForm(prev => ({ ...prev, kabkota: '' }));
  }

  function handleFileChange(e) {
    setFotoFile(e.target.files[0]);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    
    if (!form.jk || !form.provinsi || !form.kabkota) {
      alert("Harap lengkapi pilihan Jenis Kelamin, Provinsi, dan Kabupaten/Kota!");
      return;
    }

    const formData = new FormData();
    Object.keys(form).forEach(key => formData.append(key, form[key]));
    if (fotoFile) formData.append('foto', fotoFile);

    try {
      if (isEdit && initialData?.id) {
        await updateKuliah(initialData.id, formData);
        alert('Data berhasil diupdate');
      } else {
        await createKuliah(formData);
        alert('Data berhasil ditambahkan');
      }
      router.push('/kuliah');
      router.refresh();
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div style={{
      minHeight: '100vh', 
      width: '100%',
      margin: 0, 
      backgroundImage: "url('/12.png')", 
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center', 
      fontFamily: 'Arial, sans-serif',
      padding: '40px 20px',
      boxSizing: 'border-box' 
    }}>
      
      <form onSubmit={handleSubmit} style={{ 
        maxWidth: '750px', 
        width: '100%',
        backgroundColor: 'rgba(230, 204, 178, 0.85)', 
        padding: '40px', 
        borderRadius: '15px', 
        boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
        border: '1px solid rgba(255,255,255,0.2)',
        boxSizing: 'border-box'
      }}>
        
        <style>{`
          .custom-select-container { outline: none; }
          .custom-select-options {
            position: absolute; top: 100%; left: 0; right: 0;
            background-color: #E6CCB2; border: 1px solid #8B4513; border-radius: 8px;
            margin-top: 5px; padding: 0; list-style: none; z-index: 1000;
            max-height: 200px; overflow-y: auto; box-shadow: 0 4px 15px rgba(0,0,0,0.2);
          }
          .custom-select-item {
            padding: 10px 12px; cursor: pointer; color: #292322; font-size: 14px;
            transition: background-color 0.2s;
          }
          /* WARNA HOVER DI SINI */
          .custom-select-item:hover {
            background-color: #8B4513; color: #ffffff;
          }
          .custom-select-item.selected {
            background-color: #D4A373; color: #ffffff; font-weight: bold;
          }
        `}</style>

        <h2 style={{ 
          color: '#292322', 
          marginBottom: '30px', 
          textAlign: 'center',
          textTransform: 'uppercase',
          fontWeight: 'bold',
          letterSpacing: '2px'
        }}>
          FORMULIR PENDAFTARAN
        </h2>
        
        <div style={{ display: 'flex', gap: '20px', width: '100%', marginBottom: '20px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 'bold', fontSize: '13px', color: '#292322', marginBottom: '8px' }}>NAMA LENGKAP:</label>
            <input type="text" name="nama" value={form.nama} onChange={handleChange} required 
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #8B4513', backgroundColor: 'rgba(255, 255, 255, 0.4)', boxSizing: 'border-box', fontSize: '14px', color: '#292322' }} 
            />
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 'bold', fontSize: '13px', color: '#292322', marginBottom: '8px' }}>JENIS KELAMIN:</label>
            <CustomSelect 
              name="jk" 
              value={form.jk} 
              onChange={handleChange} 
              placeholder="-- Pilih L/P --"
              options={[
                { value: '1', label: 'Laki-laki' },
                { value: '2', label: 'Perempuan' }
              ]}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '20px', width: '100%', marginBottom: '20px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 'bold', fontSize: '13px', color: '#292322', marginBottom: '8px' }}>TEMPAT LAHIR:</label>
            <input type="text" name="tempatlahir" value={form.tempatlahir} onChange={handleChange} required 
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #8B4513', backgroundColor: 'rgba(255, 255, 255, 0.4)', boxSizing: 'border-box', fontSize: '14px', color: '#292322' }} 
            />
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 'bold', fontSize: '13px', color: '#292322', marginBottom: '8px' }}>TANGGAL LAHIR:</label>
            <input type="date" name="tanggallahir" value={form.tanggallahir} onChange={handleChange} required 
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #8B4513', backgroundColor: 'rgba(255, 255, 255, 0.4)', boxSizing: 'border-box', fontSize: '14px', color: '#292322' }} 
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '20px', width: '100%', marginBottom: '20px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 'bold', fontSize: '13px', color: '#292322', marginBottom: '8px' }}>AGAMA:</label>
            <input type="text" name="agama" value={form.agama} onChange={handleChange} required 
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #8B4513', backgroundColor: 'rgba(255, 255, 255, 0.4)', boxSizing: 'border-box', fontSize: '14px', color: '#292322' }} 
            />
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 'bold', fontSize: '13px', color: '#292322', marginBottom: '8px' }}>NOMOR TELEPON:</label>
            <input type="text" name="telepon" value={form.telepon} onChange={handleChange} required 
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #8B4513', backgroundColor: 'rgba(255, 255, 255, 0.4)', boxSizing: 'border-box', fontSize: '14px', color: '#292322' }} 
            />
          </div>
        </div>

        <div style={{ width: '100%', marginBottom: '20px' }}>
          <label style={{ display: 'block', fontWeight: 'bold', fontSize: '13px', color: '#292322', marginBottom: '8px' }}>ALAMAT:</label>
          <div style={{ display: 'flex', width: '100%' }}>
            <textarea name="alamat" value={form.alamat} onChange={handleChange} required rows="3" 
              style={{ flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid #8B4513', backgroundColor: 'rgba(255, 255, 255, 0.4)', boxSizing: 'border-box', fontSize: '14px', color: '#292322', resize: 'vertical' }} 
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '20px', width: '100%', marginBottom: '20px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 'bold', fontSize: '13px', color: '#292322', marginBottom: '8px' }}>HOBI:</label>
            <input type="text" name="hobi" value={form.hobi} onChange={handleChange} required 
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #8B4513', backgroundColor: 'rgba(255, 255, 255, 0.4)', boxSizing: 'border-box', fontSize: '14px', color: '#292322' }} 
            />
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 'bold', fontSize: '13px', color: '#292322', marginBottom: '8px' }}>CITA-CITA:</label>
            <input type="text" name="citacita" value={form.citacita} onChange={handleChange} required 
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #8B4513', backgroundColor: 'rgba(255, 255, 255, 0.4)', boxSizing: 'border-box', fontSize: '14px', color: '#292322' }} 
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '20px', width: '100%', marginBottom: '20px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 'bold', fontSize: '13px', color: '#292322', marginBottom: '8px' }}>PROVINSI:</label>
            <CustomSelect 
              name="provinsi" 
              value={form.provinsi} 
              onChange={handleChange} 
              placeholder="-- Pilih Provinsi --"
              options={listProvinsi.map(p => ({ value: p.id, label: p.nama_provinsi }))}
            />
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 'bold', fontSize: '13px', color: '#292322', marginBottom: '8px' }}>KABUPATEN / KOTA:</label>
            <CustomSelect 
              name="kabkota" 
              value={form.kabkota} 
              onChange={handleChange} 
              placeholder="-- Pilih Kab/Kota --"
              disabled={!form.provinsi}
              options={kabkotaFiltered.map(k => ({ value: k.id, label: k.nama_kabkota }))}
            />
          </div>
        </div>

        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          width: '100%', 
          marginBottom: '30px', 
          padding: '15px', 
          border: '2px dashed #8B4513', 
          borderRadius: '10px', 
          boxSizing: 'border-box',
          backgroundColor: 'rgba(255, 255, 255, 0.4)'
        }}>
          <label style={{ fontWeight: 'bold', fontSize: '13px', color: '#292322', marginBottom: '8px' }}>UPLOAD FOTO:</label>
          <input type="file" accept="image/*" onChange={handleFileChange} style={{ marginTop: '5px', width: '100%' }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          <button type="submit" style={{ 
            backgroundColor: '#8B4513', 
            color: 'white', 
            fontWeight: 'bold', 
            fontSize: '16px', 
            border: 'none', 
            cursor: 'pointer', 
            borderRadius: '8px', 
            padding: '15px 50px', 
            textTransform: 'uppercase'
          }}>
            Simpan Data Pendaftar
          </button>
        </div>
      </form>
    </div>
  );
}