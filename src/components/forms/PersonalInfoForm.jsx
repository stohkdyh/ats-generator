import InputField from './InputField';
import FormSection from './FormSection';

export default function PersonalInfoForm({ personalInfo, setPersonalInfo }) {
  return (
    <FormSection
      title="Informasi Pribadi"
      description="Pastikan data kontak akurat agar recruiter mudah menghubungi Anda."
    >
      <InputField
        id="full_name"
        label="Nama Lengkap"
        value={personalInfo.full_name}
        onChange={(value) => setPersonalInfo('full_name', value)}
        required
      />

      <InputField
        id="job_title"
        label="Posisi yang Dilamar"
        value={personalInfo.job_title}
        onChange={(value) => setPersonalInfo('job_title', value)}
        placeholder="Contoh: Frontend Developer"
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <InputField
          id="email"
          label="Email"
          type="email"
          required
          value={personalInfo.email}
          onChange={(value) => setPersonalInfo('email', value)}
        />

        <InputField
          id="phone"
          label="No. Telepon"
          required
          value={personalInfo.phone}
          onChange={(value) => setPersonalInfo('phone', value)}
        />
      </div>

      <InputField
        id="location"
        label="Lokasi"
        value={personalInfo.location}
        onChange={(value) => setPersonalInfo('location', value)}
        placeholder="Contoh: Jakarta, Indonesia"
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <InputField
          id="linkedin_url"
          label="URL LinkedIn"
          value={personalInfo.linkedin_url}
          onChange={(value) => setPersonalInfo('linkedin_url', value)}
          placeholder="https://linkedin.com/in/username"
        />

        <InputField
          id="portfolio_url"
          label="URL Portofolio"
          value={personalInfo.portfolio_url}
          onChange={(value) => setPersonalInfo('portfolio_url', value)}
          placeholder="https://yourportfolio.com"
        />
      </div>
    </FormSection>
  );
}
