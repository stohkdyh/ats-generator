import { useRef } from 'react';
import ATSChecklist from './components/ATSChecklist';
import CVPreview from './components/CVPreview';
import CertificationsForm from './components/forms/CertificationsForm';
import EducationForm from './components/forms/EducationForm';
import PersonalInfoForm from './components/forms/PersonalInfoForm';
import ProjectsForm from './components/forms/ProjectsForm';
import SkillsForm from './components/forms/SkillsForm';
import SummaryForm from './components/forms/SummaryForm';
import WorkExperienceForm from './components/forms/WorkExperienceForm';
import { useCVStore } from './store/cvStore';
import { normalizeImportedCV, toSchemaPayload } from './utils/exportUtils';

function Button({ children, onClick, variant = 'default' }) {
  const variantClasses = {
    default: 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
    primary: 'border-sky-700 bg-sky-700 text-white hover:bg-sky-800',
    danger: 'border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-lg border px-3 py-2 text-sm font-medium transition ${
        variantClasses[variant] || variantClasses.default
      }`}
    >
      {children}
    </button>
  );
}

export default function App() {
  const fileInputRef = useRef(null);

  const {
    cv,
    setPersonalInfo,
    setSummary,
    setSkillsText,
    addWorkExperience,
    updateWorkExperience,
    removeWorkExperience,
    addWorkBullet,
    updateWorkBullet,
    removeWorkBullet,
    addEducation,
    updateEducation,
    removeEducation,
    addProject,
    updateProject,
    removeProject,
    addProjectBullet,
    updateProjectBullet,
    removeProjectBullet,
    addCertification,
    updateCertification,
    removeCertification,
    loadSampleData,
    resetCV,
    importCV,
  } = useCVStore();

  const handleExportJSON = () => {
    const payload = toSchemaPayload(cv);
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ats-cv-data.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleImportJSON = async (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    try {
      const content = await file.text();
      const parsed = JSON.parse(content);
      const normalized = normalizeImportedCV(parsed);
      importCV(normalized);
      window.alert('Data CV berhasil diimpor.');
    } catch (_error) {
      window.alert('File JSON tidak valid. Periksa format file lalu coba lagi.');
    } finally {
      event.target.value = '';
    }
  };

  const handleReset = () => {
    const confirmation = window.confirm(
      'Apakah Anda yakin ingin menghapus seluruh data CV yang sedang diisi?',
    );

    if (confirmation) {
      resetCV();
    }
  };

  const handleLoadSample = () => {
    const confirmation = window.confirm(
      'Muat data contoh? Data yang sedang diisi akan tergantikan.',
    );

    if (confirmation) {
      loadSampleData();
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="no-print border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">ATS-Friendly CV Generator</h1>
          <p className="mt-1 max-w-3xl text-sm text-slate-600">
            Buat CV satu kolom yang kompatibel dengan ATS, simpan otomatis di browser, dan unduh
            sebagai PDF berbasis teks.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="primary" onClick={handlePrint}>
              Unduh PDF (Print)
            </Button>
            <Button onClick={handleExportJSON}>Ekspor JSON</Button>
            <Button onClick={handleImportClick}>Impor JSON</Button>
            <Button onClick={handleLoadSample}>Muat Contoh</Button>
            <Button variant="danger" onClick={handleReset}>
              Reset Data
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportJSON}
              className="hidden"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-2 lg:items-start">
        <section className="no-print space-y-4">
          <PersonalInfoForm personalInfo={cv.personal_info} setPersonalInfo={setPersonalInfo} />
          <SummaryForm summary={cv.summary} setSummary={setSummary} />
          <WorkExperienceForm
            workExperience={cv.work_experience}
            addWorkExperience={addWorkExperience}
            updateWorkExperience={updateWorkExperience}
            removeWorkExperience={removeWorkExperience}
            addWorkBullet={addWorkBullet}
            updateWorkBullet={updateWorkBullet}
            removeWorkBullet={removeWorkBullet}
          />
          <EducationForm
            education={cv.education}
            addEducation={addEducation}
            updateEducation={updateEducation}
            removeEducation={removeEducation}
          />
          <SkillsForm skills={cv.skills} setSkillsText={setSkillsText} />
          <ProjectsForm
            projects={cv.projects}
            addProject={addProject}
            updateProject={updateProject}
            removeProject={removeProject}
            addProjectBullet={addProjectBullet}
            updateProjectBullet={updateProjectBullet}
            removeProjectBullet={removeProjectBullet}
          />
          <CertificationsForm
            certifications={cv.certifications}
            addCertification={addCertification}
            updateCertification={updateCertification}
            removeCertification={removeCertification}
          />
        </section>

        <section className="space-y-4 lg:sticky lg:top-4">
          <div className="no-print rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">Preview CV</h2>
            <p className="mt-1 text-sm text-slate-600">
              Gunakan tombol <span className="font-semibold">Unduh PDF (Print)</span>, lalu pilih
              <span className="font-semibold"> Save as PDF</span> pada dialog browser.
            </p>
          </div>
          <CVPreview cv={cv} />
          <div className="no-print">
            <ATSChecklist cv={cv} />
          </div>
        </section>
      </main>
    </div>
  );
}
