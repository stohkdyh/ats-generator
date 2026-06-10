import FormSection from './FormSection';
import InputField from './InputField';

export default function EducationForm({
  education,
  addEducation,
  updateEducation,
  removeEducation,
}) {
  return (
    <FormSection
      title="Pendidikan"
      description="Gunakan format jelas agar mudah dipindai ATS dan recruiter."
      action={
        <button
          type="button"
          onClick={addEducation}
          className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-700"
        >
          + Tambah
        </button>
      }
    >
      {education.map((item, index) => (
        <div key={item.id} className="rounded-lg border border-slate-200 p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-800">Pendidikan #{index + 1}</h3>
            <button
              type="button"
              onClick={() => removeEducation(item.id)}
              disabled={education.length === 1}
              className="rounded-md border border-rose-200 px-2.5 py-1 text-xs font-medium text-rose-700 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Hapus
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <InputField
              id={`institution_${item.id}`}
              label="Institusi"
              required
              value={item.institution}
              onChange={(value) => updateEducation(item.id, 'institution', value)}
            />
            <InputField
              id={`degree_${item.id}`}
              label="Gelar"
              required
              value={item.degree}
              onChange={(value) => updateEducation(item.id, 'degree', value)}
            />
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <InputField
              id={`major_${item.id}`}
              label="Jurusan"
              value={item.major}
              onChange={(value) => updateEducation(item.id, 'major', value)}
            />
            <InputField
              id={`education_location_${item.id}`}
              label="Lokasi"
              value={item.location}
              onChange={(value) => updateEducation(item.id, 'location', value)}
            />
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <InputField
              id={`education_start_date_${item.id}`}
              label="Mulai"
              type="month"
              required
              value={item.start_date}
              onChange={(value) => updateEducation(item.id, 'start_date', value)}
            />
            <InputField
              id={`education_end_date_${item.id}`}
              label="Selesai"
              type="month"
              value={item.end_date}
              onChange={(value) => updateEducation(item.id, 'end_date', value)}
            />
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <InputField
              id={`education_gpa_${item.id}`}
              label="IPK (opsional)"
              value={item.gpa}
              onChange={(value) => updateEducation(item.id, 'gpa', value)}
              placeholder="Contoh: 3.75/4.00"
            />

            <label className="flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={item.current_education}
                onChange={(event) =>
                  updateEducation(item.id, 'current_education', event.target.checked)
                }
              />
              Masih menempuh pendidikan ini
            </label>
          </div>
        </div>
      ))}
    </FormSection>
  );
}
