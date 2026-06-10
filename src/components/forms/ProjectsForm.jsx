import FormSection from './FormSection';
import InputField from './InputField';
import TextareaField from './TextareaField';

export default function ProjectsForm({
  projects,
  addProject,
  updateProject,
  removeProject,
  addProjectBullet,
  updateProjectBullet,
  removeProjectBullet,
}) {
  return (
    <FormSection
      title="Proyek"
      description="Bagian opsional untuk menambah kredibilitas pengalaman teknis Anda."
      action={
        <button
          type="button"
          onClick={addProject}
          className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-700"
        >
          + Tambah
        </button>
      }
    >
      {projects.map((item, index) => (
        <div key={item.id} className="rounded-lg border border-slate-200 p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-800">Proyek #{index + 1}</h3>
            <button
              type="button"
              onClick={() => removeProject(item.id)}
              disabled={projects.length === 1}
              className="rounded-md border border-rose-200 px-2.5 py-1 text-xs font-medium text-rose-700 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Hapus
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <InputField
              id={`project_name_${item.id}`}
              label="Nama Proyek"
              required
              value={item.name}
              onChange={(value) => updateProject(item.id, 'name', value)}
            />
            <InputField
              id={`project_role_${item.id}`}
              label="Peran"
              value={item.role}
              onChange={(value) => updateProject(item.id, 'role', value)}
              placeholder="Contoh: Fullstack Developer"
            />
          </div>

          <div className="mt-3">
            <InputField
              id={`project_url_${item.id}`}
              label="URL Proyek"
              value={item.url}
              onChange={(value) => updateProject(item.id, 'url', value)}
              placeholder="https://..."
            />
          </div>

          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-slate-700">Deskripsi Proyek</h4>
              <button
                type="button"
                onClick={() => addProjectBullet(item.id)}
                className="rounded-md border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                + Tambah Poin
              </button>
            </div>

            {item.description.map((point, pointIndex) => (
              <div key={`${item.id}_point_${pointIndex}`} className="flex gap-2">
                <div className="w-full">
                  <TextareaField
                    id={`project_description_${item.id}_${pointIndex}`}
                    label={`Poin #${pointIndex + 1}`}
                    rows={2}
                    value={point}
                    onChange={(value) => updateProjectBullet(item.id, pointIndex, value)}
                    placeholder="Contoh: Membangun fitur pencarian produk dengan response time < 200ms."
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeProjectBullet(item.id, pointIndex)}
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
