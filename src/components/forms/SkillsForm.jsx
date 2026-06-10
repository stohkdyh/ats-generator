import FormSection from './FormSection';
import TextareaField from './TextareaField';

export default function SkillsForm({ skills, setSkillsText }) {
  return (
    <FormSection
      title="Skills"
      description="Masukkan skill dipisahkan koma atau baris baru. Gunakan kata kunci yang relevan dengan lowongan."
    >
      <TextareaField
        id="skills"
        label="Daftar Skill"
        rows={4}
        value={skills.join(', ')}
        onChange={setSkillsText}
        placeholder="Contoh: React, JavaScript, TypeScript, REST API, Git"
      />
    </FormSection>
  );
}
