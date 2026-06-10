import FormSection from './FormSection';
import InputField from './InputField';

export default function CertificationsForm({
  certifications,
  addCertification,
  updateCertification,
  removeCertification,
}) {
  return (
    <FormSection
      title="Sertifikasi"
      description="Bagian opsional untuk menunjukkan validasi kemampuan profesional."
      action={
        <button
          type="button"
          onClick={addCertification}
          className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-700"
        >
          + Tambah
        </button>
      }
    >
      {certifications.map((item, index) => (
        <div key={item.id} className="rounded-lg border border-slate-200 p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-800">Sertifikasi #{index + 1}</h3>
            <button
              type="button"
              onClick={() => removeCertification(item.id)}
              disabled={certifications.length === 1}
              className="rounded-md border border-rose-200 px-2.5 py-1 text-xs font-medium text-rose-700 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Hapus
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <InputField
              id={`certification_name_${item.id}`}
              label="Nama Sertifikasi"
              required
              value={item.name}
              onChange={(value) => updateCertification(item.id, 'name', value)}
            />
            <InputField
              id={`certification_issuer_${item.id}`}
              label="Penerbit"
              required
              value={item.issuer}
              onChange={(value) => updateCertification(item.id, 'issuer', value)}
            />
          </div>

          <div className="mt-3">
            <InputField
              id={`certification_issue_date_${item.id}`}
              label="Tanggal Terbit"
              type="month"
              value={item.issue_date}
              onChange={(value) => updateCertification(item.id, 'issue_date', value)}
            />
          </div>
        </div>
      ))}
    </FormSection>
  );
}
