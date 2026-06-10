import FormSection from './FormSection';
import InputField from './InputField';
import TextareaField from './TextareaField';

export default function WorkExperienceForm({
  workExperience,
  addWorkExperience,
  updateWorkExperience,
  removeWorkExperience,
  addWorkBullet,
  updateWorkBullet,
  removeWorkBullet,
}) {
  return (
    <FormSection
      title="Pengalaman Kerja"
      description="Fokus pada dampak kerja dengan bullet points yang terukur."
      action={
        <button
          type="button"
          onClick={addWorkExperience}
          className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-700"
        >
          + Tambah
        </button>
      }
    >
      {workExperience.map((item, index) => (
        <div key={item.id} className="rounded-lg border border-slate-200 p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-800">Pengalaman #{index + 1}</h3>
            <button
              type="button"
              onClick={() => removeWorkExperience(item.id)}
              disabled={workExperience.length === 1}
              className="rounded-md border border-rose-200 px-2.5 py-1 text-xs font-medium text-rose-700 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Hapus
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <InputField
              id={`company_${item.id}`}
              label="Perusahaan"
              value={item.company}
              required
              onChange={(value) => updateWorkExperience(item.id, 'company', value)}
            />
            <InputField
              id={`role_${item.id}`}
              label="Jabatan"
              value={item.role}
              required
              onChange={(value) => updateWorkExperience(item.id, 'role', value)}
            />
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <InputField
              id={`work_location_${item.id}`}
              label="Lokasi"
              value={item.location}
              onChange={(value) => updateWorkExperience(item.id, 'location', value)}
            />
            <label className="flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={item.current_job}
                onChange={(event) =>
                  updateWorkExperience(item.id, 'current_job', event.target.checked)
                }
              />
              Saat ini masih bekerja di sini
            </label>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <InputField
              id={`work_start_date_${item.id}`}
              label="Mulai"
              type="month"
              value={item.start_date}
              required
              onChange={(value) => updateWorkExperience(item.id, 'start_date', value)}
            />

            <InputField
              id={`work_end_date_${item.id}`}
              label="Selesai"
              type="month"
              value={item.end_date}
              onChange={(value) => updateWorkExperience(item.id, 'end_date', value)}
              placeholder={item.current_job ? 'Present' : ''}
            />
          </div>

          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-slate-700">Poin Pencapaian</h4>
              <button
                type="button"
                onClick={() => addWorkBullet(item.id)}
                className="rounded-md border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                + Tambah Poin
              </button>
            </div>

            {item.description.map((point, pointIndex) => (
              <div key={`${item.id}_point_${pointIndex}`} className="flex gap-2">
                <div className="w-full">
                  <TextareaField
                    id={`work_description_${item.id}_${pointIndex}`}
                    label={`Bullet #${pointIndex + 1}`}
                    rows={2}
                    value={point}
                    onChange={(value) => updateWorkBullet(item.id, pointIndex, value)}
                    placeholder="Contoh: Meningkatkan conversion rate landing page sebesar 25%."
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeWorkBullet(item.id, pointIndex)}
                  disabled={item.description.length === 1}
                  className="h-fit self-end rounded-md border border-rose-200 px-2.5 py-2 text-xs font-medium text-rose-700 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </FormSection>
  );
}
