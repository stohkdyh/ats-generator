import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import {
  createCertification,
  createEducation,
  createEmptyCV,
  createProject,
  createWorkExperience,
  sampleCV,
} from '../utils/cvFactory';

const ensureAtLeastOne = (items, createFallback) =>
  items.length > 0 ? items : [createFallback()];

const updateById = (items, id, updater) =>
  items.map((item) => (item.id === id ? updater(item) : item));

export const useCVStore = create(
  persist(
    (set) => ({
      cv: createEmptyCV(),

      setPersonalInfo: (field, value) =>
        set((state) => ({
          cv: {
            ...state.cv,
            personal_info: {
              ...state.cv.personal_info,
              [field]: value,
            },
          },
        })),

      setSummary: (value) =>
        set((state) => ({
          cv: {
            ...state.cv,
            summary: value,
          },
        })),

      setSkillsText: (value) => {
        const parsedSkills = value
          .split(/,|\n/g)
          .map((item) => item.trim())
          .filter(Boolean);

        set((state) => ({
          cv: {
            ...state.cv,
            skills: Array.from(new Set(parsedSkills)),
          },
        }));
      },

      addWorkExperience: () =>
        set((state) => ({
          cv: {
            ...state.cv,
            work_experience: [...state.cv.work_experience, createWorkExperience()],
          },
        })),

      updateWorkExperience: (id, field, value) =>
        set((state) => ({
          cv: {
            ...state.cv,
            work_experience: updateById(state.cv.work_experience, id, (item) => ({
              ...item,
              [field]: value,
            })),
          },
        })),

      removeWorkExperience: (id) =>
        set((state) => {
          const filtered = state.cv.work_experience.filter((item) => item.id !== id);

          return {
            cv: {
              ...state.cv,
              work_experience: ensureAtLeastOne(filtered, createWorkExperience),
            },
          };
        }),

      addWorkBullet: (id) =>
        set((state) => ({
          cv: {
            ...state.cv,
            work_experience: updateById(state.cv.work_experience, id, (item) => ({
              ...item,
              description: [...item.description, ''],
            })),
          },
        })),

      updateWorkBullet: (id, index, value) =>
        set((state) => ({
          cv: {
            ...state.cv,
            work_experience: updateById(state.cv.work_experience, id, (item) => ({
              ...item,
              description: item.description.map((point, pointIndex) =>
                pointIndex === index ? value : point,
              ),
            })),
          },
        })),

      removeWorkBullet: (id, index) =>
        set((state) => ({
          cv: {
            ...state.cv,
            work_experience: updateById(state.cv.work_experience, id, (item) => ({
              ...item,
              description: ensureAtLeastOne(
                item.description.filter((_, pointIndex) => pointIndex !== index),
                () => '',
              ),
            })),
          },
        })),

      addEducation: () =>
        set((state) => ({
          cv: {
            ...state.cv,
            education: [...state.cv.education, createEducation()],
          },
        })),

      updateEducation: (id, field, value) =>
        set((state) => ({
          cv: {
            ...state.cv,
            education: updateById(state.cv.education, id, (item) => ({
              ...item,
              [field]: value,
            })),
          },
        })),

      removeEducation: (id) =>
        set((state) => {
          const filtered = state.cv.education.filter((item) => item.id !== id);

          return {
            cv: {
              ...state.cv,
              education: ensureAtLeastOne(filtered, createEducation),
            },
          };
        }),

      addProject: () =>
        set((state) => ({
          cv: {
            ...state.cv,
            projects: [...state.cv.projects, createProject()],
          },
        })),

      updateProject: (id, field, value) =>
        set((state) => ({
          cv: {
            ...state.cv,
            projects: updateById(state.cv.projects, id, (item) => ({
              ...item,
              [field]: value,
            })),
          },
        })),

      removeProject: (id) =>
        set((state) => {
          const filtered = state.cv.projects.filter((item) => item.id !== id);

          return {
            cv: {
              ...state.cv,
              projects: ensureAtLeastOne(filtered, createProject),
            },
          };
        }),

      addProjectBullet: (id) =>
        set((state) => ({
          cv: {
            ...state.cv,
            projects: updateById(state.cv.projects, id, (item) => ({
              ...item,
              description: [...item.description, ''],
            })),
          },
        })),

      updateProjectBullet: (id, index, value) =>
        set((state) => ({
          cv: {
            ...state.cv,
            projects: updateById(state.cv.projects, id, (item) => ({
              ...item,
              description: item.description.map((point, pointIndex) =>
                pointIndex === index ? value : point,
              ),
            })),
          },
        })),

      removeProjectBullet: (id, index) =>
        set((state) => ({
          cv: {
            ...state.cv,
            projects: updateById(state.cv.projects, id, (item) => ({
              ...item,
              description: ensureAtLeastOne(
                item.description.filter((_, pointIndex) => pointIndex !== index),
                () => '',
              ),
            })),
          },
        })),

      addCertification: () =>
        set((state) => ({
          cv: {
            ...state.cv,
            certifications: [...state.cv.certifications, createCertification()],
          },
        })),

      updateCertification: (id, field, value) =>
        set((state) => ({
          cv: {
            ...state.cv,
            certifications: updateById(state.cv.certifications, id, (item) => ({
              ...item,
              [field]: value,
            })),
          },
        })),

      removeCertification: (id) =>
        set((state) => {
          const filtered = state.cv.certifications.filter((item) => item.id !== id);

          return {
            cv: {
              ...state.cv,
              certifications: ensureAtLeastOne(filtered, createCertification),
            },
          };
        }),

      loadSampleData: () => set({ cv: JSON.parse(JSON.stringify(sampleCV)) }),
      resetCV: () => set({ cv: createEmptyCV() }),
      importCV: (cvPayload) => set({ cv: cvPayload }),
    }),
    {
      name: 'ats-cv-generator-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ cv: state.cv }),
    },
  ),
);
