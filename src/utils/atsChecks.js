import { toSchemaPayload } from './exportUtils';

const requiredText = (text) => typeof text === 'string' && text.trim().length > 0;

export const evaluateATSReadiness = (cv) => {
  const data = toSchemaPayload(cv);

  const checks = [
    {
      label: 'Nama lengkap terisi',
      pass: requiredText(data.personal_info.full_name),
    },
    {
      label: 'Email valid terisi',
      pass: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.personal_info.email || ''),
    },
    {
      label: 'Nomor telepon terisi',
      pass: requiredText(data.personal_info.phone),
    },
    {
      label: 'Ringkasan profesional minimal 40 karakter',
      pass: (data.summary || '').trim().length >= 40,
    },
    {
      label: 'Minimal 1 pengalaman kerja dengan role & perusahaan',
      pass: data.work_experience.some(
        (item) => requiredText(item.role) && requiredText(item.company),
      ),
    },
    {
      label: 'Poin pencapaian pengalaman kerja tersedia',
      pass: data.work_experience.some((item) => (item.description || []).length > 0),
    },
    {
      label: 'Minimal 1 data pendidikan terisi',
      pass: data.education.some(
        (item) => requiredText(item.institution) && requiredText(item.degree),
      ),
    },
    {
      label: 'Skill minimal 5 kata kunci',
      pass: data.skills.length >= 5,
    },
  ];

  const passed = checks.filter((item) => item.pass).length;
  const score = Math.round((passed / checks.length) * 100);

  return {
    checks,
    score,
  };
};
