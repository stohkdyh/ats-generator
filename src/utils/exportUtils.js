import {
  createCertification,
  createEducation,
  createProject,
  createWorkExperience,
} from "./cvFactory";

const cleanArray = (items) =>
  items.filter((item) => typeof item === "string" && item.trim());
const asObject = (value) =>
  typeof value === "object" && value !== null ? value : {};

const mapExperienceForExport = (item) => ({
  company: item.company || "",
  role: item.role || "",
  location: item.location || "",
  start_date: item.start_date || "",
  end_date: item.end_date || "",
  current_job: Boolean(item.current_job),
  description: cleanArray(item.description || []),
});

const mapEducationForExport = (item) => ({
  institution: item.institution || "",
  degree: item.degree || "",
  major: item.major || "",
  location: item.location || "",
  start_date: item.start_date || "",
  end_date: item.end_date || "",
  current_education: Boolean(item.current_education),
  gpa: item.gpa || "",
});

const mapProjectForExport = (item) => ({
  name: item.name || "",
  role: item.role || "",
  url: item.url || "",
  description: cleanArray(item.description || []),
});

const mapCertificationForExport = (item) => ({
  name: item.name || "",
  issuer: item.issuer || "",
  issue_date: item.issue_date || "",
});

export const toSchemaPayload = (cv) => ({
  personal_info: {
    full_name: cv.personal_info?.full_name || "",
    job_title: cv.personal_info?.job_title || "",
    email: cv.personal_info?.email || "",
    phone: cv.personal_info?.phone || "",
    location: cv.personal_info?.location || "",
    linkedin_url: cv.personal_info?.linkedin_url || "",
    portfolio_url: cv.personal_info?.portfolio_url || "",
  },
  summary: cv.summary || "",
  work_experience: (cv.work_experience || []).map(mapExperienceForExport),
  education: (cv.education || []).map(mapEducationForExport),
  skills: cleanArray(cv.skills || []),
  projects: (cv.projects || []).map(mapProjectForExport),
  certifications: (cv.certifications || []).map(mapCertificationForExport),
});

export const normalizeImportedCV = (raw) => {
  const safe = typeof raw === "object" && raw !== null ? raw : {};

  const workExperience = Array.isArray(safe.work_experience)
    ? safe.work_experience.map((item) => {
        const currentItem = asObject(item);

        return {
          ...createWorkExperience(),
          ...currentItem,
          description: Array.isArray(currentItem.description)
            ? currentItem.description
            : [""],
        };
      })
    : [createWorkExperience()];

  const education = Array.isArray(safe.education)
    ? safe.education.map((item) => ({
        ...createEducation(),
        ...asObject(item),
      }))
    : [createEducation()];

  const projects = Array.isArray(safe.projects)
    ? safe.projects.map((item) => {
        const currentItem = asObject(item);

        return {
          ...createProject(),
          ...currentItem,
          description: Array.isArray(currentItem.description)
            ? currentItem.description
            : [""],
        };
      })
    : [createProject()];

  const certifications = Array.isArray(safe.certifications)
    ? safe.certifications.map((item) => ({
        ...createCertification(),
        ...asObject(item),
      }))
    : [createCertification()];

  const skills = Array.isArray(safe.skills)
    ? safe.skills
        .filter((item) => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];

  return {
    personal_info: {
      full_name: safe.personal_info?.full_name || "",
      job_title: safe.personal_info?.job_title || "",
      email: safe.personal_info?.email || "",
      phone: safe.personal_info?.phone || "",
      location: safe.personal_info?.location || "",
      linkedin_url: safe.personal_info?.linkedin_url || "",
      portfolio_url: safe.personal_info?.portfolio_url || "",
    },
    summary: safe.summary || "",
    work_experience: workExperience.length
      ? workExperience
      : [createWorkExperience()],
    education: education.length ? education : [createEducation()],
    skills,
    projects: projects.length ? projects : [createProject()],
    certifications: certifications.length
      ? certifications
      : [createCertification()],
  };
};
