import { formatDateRange, normalizeUrl } from "../utils/formatters";

function SectionTitle({ children }) {
  return (
    <h2 className="mb-2 mt-5 border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-[0.2em] text-slate-700">
      {children}
    </h2>
  );
}

function renderBulletList(points) {
  const filtered = (points || []).filter((item) => item && item.trim());

  if (!filtered.length) {
    return null;
  }

  return (
    <ul className="list-disc space-y-1 pl-4 text-[13px] leading-5 text-slate-800">
      {filtered.map((point, index) => (
        <li key={`${point}_${index}`}>{point}</li>
      ))}
    </ul>
  );
}

function renderLink(url) {
  const normalized = normalizeUrl(url);

  if (!normalized) {
    return null;
  }

  return (
    <a
      href={normalized}
      target="_blank"
      rel="noreferrer"
      className="underline decoration-slate-400"
    >
      {url}
    </a>
  );
}

export default function CVPreview({ cv }) {
  const personalInfo = cv.personal_info;

  const contactItems = [
    {
      value: personalInfo.email,
      href: personalInfo.email ? `mailto:${personalInfo.email}` : "",
    },
    {
      value: personalInfo.phone,
      href: personalInfo.phone
        ? `tel:${personalInfo.phone.replace(/\s+/g, "")}`
        : "",
    },
    {
      value: personalInfo.location,
      href: "",
    },
    {
      value: personalInfo.linkedin_url,
      href: normalizeUrl(personalInfo.linkedin_url),
    },
    {
      value: personalInfo.portfolio_url,
      href: normalizeUrl(personalInfo.portfolio_url),
    },
  ].filter((item) => item.value && item.value.trim());

  const hasWorkExperience = cv.work_experience.some(
    (item) => item.company || item.role,
  );
  const hasEducation = cv.education.some(
    (item) => item.institution || item.degree,
  );
  const hasProjects = cv.projects.some((item) => item.name);
  const hasCertifications = cv.certifications.some(
    (item) => item.name || item.issuer,
  );

  return (
    <article
      id="cv-print-area"
      className="mx-auto min-h-[297mm] w-full max-w-[210mm] border border-slate-200 bg-white p-6 shadow-sm print:min-h-0 print:max-w-none print:border-0 print:p-0 print:shadow-none"
    >
      <header>
        <h1 className="text-3xl font-bold uppercase tracking-wide text-slate-900">
          {personalInfo.full_name || "Nama Lengkap"}
        </h1>
        {personalInfo.job_title ? (
          <p className="mt-1 text-base font-medium text-slate-700">
            {personalInfo.job_title}
          </p>
        ) : null}

        {contactItems.length ? (
          <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-slate-700">
            {contactItems.map((item, index) => (
              <span key={`${item.value}_${index}`}>
                {index > 0 ? "• " : ""}
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </span>
            ))}
          </p>
        ) : null}
      </header>

      <SectionTitle>Professional Summary</SectionTitle>
      <p className="text-[13px] leading-6 text-slate-800">
        {cv.summary?.trim() ||
          "Tambahkan ringkasan profesional Anda pada panel form untuk melihat preview lengkap CV."}
      </p>

      {hasWorkExperience ? (
        <>
          <SectionTitle>Work Experience</SectionTitle>
          <div className="space-y-3">
            {cv.work_experience.map((item) => {
              if (!item.company && !item.role) {
                return null;
              }

              return (
                <section key={item.id}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="text-[13px] font-semibold text-slate-900">
                      {[item.role, item.company].filter(Boolean).join(" - ")}
                    </p>
                    <p className="text-[12px] text-slate-700">
                      {formatDateRange(
                        item.start_date,
                        item.end_date,
                        item.current_job,
                      )}
                    </p>
                  </div>

                  {item.location ? (
                    <p className="mb-1 text-[12px] text-slate-600">
                      {item.location}
                    </p>
                  ) : null}

                  {renderBulletList(item.description)}
                </section>
              );
            })}
          </div>
        </>
      ) : null}

      {hasEducation ? (
        <>
          <SectionTitle>Education</SectionTitle>
          <div className="space-y-3">
            {cv.education.map((item) => {
              if (!item.institution && !item.degree) {
                return null;
              }

              return (
                <section key={item.id}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="text-[13px] font-semibold text-slate-900">
                      {[item.degree, item.major].filter(Boolean).join(", ")}
                    </p>
                    <p className="text-[12px] text-slate-700">
                      {formatDateRange(
                        item.start_date,
                        item.end_date,
                        item.current_education,
                      )}
                    </p>
                  </div>
                  <p className="text-[12px] text-slate-700">
                    {[item.institution, item.location]
                      .filter(Boolean)
                      .join(" - ")}
                    {item.gpa ? ` | GPA: ${item.gpa}` : ""}
                  </p>
                </section>
              );
            })}
          </div>
        </>
      ) : null}

      {cv.skills.length ? (
        <>
          <SectionTitle>Skills</SectionTitle>
          <p className="text-[13px] leading-6 text-slate-800">
            {cv.skills.join(", ")}
          </p>
        </>
      ) : null}

      {hasProjects ? (
        <>
          <SectionTitle>Projects</SectionTitle>
          <div className="space-y-3">
            {cv.projects.map((item) => {
              if (!item.name) {
                return null;
              }

              return (
                <section key={item.id}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[13px] font-semibold text-slate-900">
                      {[item.name, item.role].filter(Boolean).join(" - ")}
                    </p>
                    {item.url ? (
                      <p className="text-[12px] text-slate-700">
                        {renderLink(item.url)}
                      </p>
                    ) : null}
                  </div>
                  {renderBulletList(item.description)}
                </section>
              );
            })}
          </div>
        </>
      ) : null}

      {hasCertifications ? (
        <>
          <SectionTitle>Certifications</SectionTitle>
          <ul className="space-y-2 text-[13px] text-slate-800">
            {cv.certifications.map((item) => {
              if (!item.name && !item.issuer) {
                return null;
              }

              return (
                <li key={item.id}>
                  <span className="font-semibold">{item.name}</span>
                  {item.issuer ? ` - ${item.issuer}` : ""}
                  {item.issue_date ? ` (${item.issue_date})` : ""}
                </li>
              );
            })}
          </ul>
        </>
      ) : null}
    </article>
  );
}
