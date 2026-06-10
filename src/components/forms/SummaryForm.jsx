import FormSection from './FormSection';
import TextareaField from './TextareaField';

export default function SummaryForm({ summary, setSummary }) {
  return (
    <FormSection
      title="Ringkasan Profesional"
      description="Tuliskan 2-4 kalimat singkat berisi pengalaman, keahlian utama, dan dampak kerja Anda."
    >
      <TextareaField
        id="summary"
        label="Summary"
        value={summary}
        onChange={setSummary}
        rows={5}
        required
        placeholder="Contoh: Software Engineer dengan 3+ tahun pengalaman membangun aplikasi web skala produksi..."
      />
    </FormSection>
  );
}
