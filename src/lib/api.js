const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getProvinsi() {
  const res = await fetch(`${API_URL}/provinsi`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal mengambil data provinsi');
  return res.json();
}

export async function getKabkota() {
  const res = await fetch(`${API_URL}/kabkota`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal mengambil data kabkota');
  return res.json();
}

export async function getKuliah() {
  const res = await fetch(`${API_URL}/kuliah`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal mengambil data mahasiswa');
  return res.json();
}

export async function getKuliahById(id) {
  const res = await fetch(`${API_URL}/kuliah/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal mengambil detail mahasiswa');
  return res.json();
}

export async function createKuliah(formData) {
  const res = await fetch(`${API_URL}/kuliah`, {
    method: 'POST',
    body: formData, 
  });
  if (!res.ok) throw new Error('Gagal menambahkan data');
  return res.json();
}

export async function updateKuliah(id, formData) {
  const res = await fetch(`${API_URL}/kuliah/${id}`, {
    method: 'PUT',
    body: formData,
  });
  if (!res.ok) throw new Error('Gagal mengubah data');
  return res.json();
}

export async function deleteKuliah(id) {
  const res = await fetch(`${API_URL}/kuliah/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Gagal menghapus data');
  return res.json();
}