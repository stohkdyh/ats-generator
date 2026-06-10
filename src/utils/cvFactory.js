export const createId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

export const createWorkExperience = () => ({
  id: createId(),
  company: '',
  role: '',
  location: '',
  start_date: '',
  end_date: '',
  current_job: false,
  description: [''],
});

export const createEducation = () => ({
  id: createId(),
  institution: '',
  degree: '',
  major: '',
  location: '',
  start_date: '',
  end_date: '',
  current_education: false,
  gpa: '',
});

export const createProject = () => ({
  id: createId(),
  name: '',
  role: '',
  url: '',
  description: [''],
});

export const createCertification = () => ({
  id: createId(),
  name: '',
  issuer: '',
  issue_date: '',
});

export const createEmptyCV = () => ({
  personal_info: {
    full_name: '',
    job_title: '',
    email: '',
    phone: '',
    location: '',
    linkedin_url: '',
    portfolio_url: '',
  },
  summary: '',
  work_experience: [createWorkExperience()],
  education: [createEducation()],
  skills: [],
  projects: [createProject()],
  certifications: [createCertification()],
});

export const sampleCV = {
  personal_info: {
    full_name: 'Andi Pratama',
    job_title: 'Frontend Developer',
    email: 'andi.pratama@email.com',
    phone: '+62 812-3456-7890',
    location: 'Jakarta, Indonesia',
    linkedin_url: 'https://linkedin.com/in/andipratama',
    portfolio_url: 'https://andipratama.dev',
  },
  summary:
    'Frontend Developer dengan 4+ tahun pengalaman membangun aplikasi web React yang cepat, aksesibel, dan mudah dipelihara. Terbiasa berkolaborasi lintas tim untuk meningkatkan performa, kualitas kode, serta pengalaman pengguna.',
  work_experience: [
    {
      id: createId(),
      company: 'PT Digital Nusantara',
      role: 'Senior Frontend Developer',
      location: 'Jakarta',
      start_date: '2022-03',
      end_date: '',
      current_job: true,
      description: [
        'Memimpin migrasi aplikasi legacy ke React + Vite sehingga waktu build berkurang 45%.',
        'Berkolaborasi dengan tim backend untuk merancang API contract yang menurunkan bug integrasi sebesar 30%.',
        'Menerapkan praktik testing dan code review yang meningkatkan stabilitas rilis bulanan.',
      ],
    },
    {
      id: createId(),
      company: 'CV Inovasi Tech',
      role: 'Frontend Developer',
      location: 'Bandung',
      start_date: '2020-01',
      end_date: '2022-02',
      current_job: false,
      description: [
        'Mengembangkan dashboard internal untuk tim operasional dengan React dan Chart.js.',
        'Mengoptimalkan performa halaman utama dan menurunkan Largest Contentful Paint hingga 40%.',
      ],
    },
  ],
  education: [
    {
      id: createId(),
      institution: 'Universitas Indonesia',
      degree: 'Sarjana Komputer',
      major: 'Ilmu Komputer',
      location: 'Depok',
      start_date: '2015-08',
      end_date: '2019-07',
      current_education: false,
      gpa: '3.67/4.00',
    },
  ],
  skills: [
    'React',
    'JavaScript',
    'TypeScript',
    'HTML',
    'CSS',
    'Tailwind CSS',
    'REST API',
    'Git',
    'Testing',
  ],
  projects: [
    {
      id: createId(),
      name: 'ATS CV Generator',
      role: 'Personal Project',
      url: 'https://github.com/andipratama/ats-cv-generator',
      description: [
        'Membangun generator CV ramah ATS berbasis React + Zustand + Tailwind.',
        'Mengimplementasikan fitur ekspor PDF text-based menggunakan media print.',
      ],
    },
  ],
  certifications: [
    {
      id: createId(),
      name: 'Meta Front-End Developer Professional Certificate',
      issuer: 'Coursera',
      issue_date: '2023-11',
    },
  ],
};
