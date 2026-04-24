import { getKuliahById } from '../../../../lib/api';
import KuliahForm from '../../../../components/KuliahForm';

export default async function EditKuliahPage({ params }) {
  const resolvedParams = await params;
  const data = await getKuliahById(resolvedParams.id);
  
  return (
    <div>
      <h2>Edit Data Pendaftar</h2>
      <KuliahForm initialData={data} isEdit={true} />
    </div>
  );
}