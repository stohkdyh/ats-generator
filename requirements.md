# Master Guide & PRD: ATS-Friendly CV Generator (Client-Side)

Dokumen ini adalah panduan komprehensif sekaligus *Product Requirements Document* (PRD) untuk membangun aplikasi pembuat CV ramah ATS (*Applicant Tracking System*) menggunakan pendekatan *vibe coding* (pengembangan dibantu oleh AI). 

Semua informasi terkait strategi pencegahan "halusinasi" AI, pemilihan teknologi, skema data utama, hingga langkah-langkah pengerjaan telah digabungkan ke dalam satu dokumen referensi ini.

---

## 1. Strategi Vibe Coding (Pencegahan AI "Halu")

Membangun aplikasi dengan AI memerlukan batasan yang jelas agar AI tidak menebak-nebak dan mengarang alur atau arsitektur yang tidak diperlukan.

1. **Definisi Arsitektur dan Tech Stack yang Rigid:** Sebutkan tumpukan teknologi secara spesifik di setiap *system prompt*. Hindari memberikan kebebasan pada AI untuk memilih *library* inti (misalnya untuk *state management* atau *render* PDF).
2. **Data Schema sebagai "Sumber Kebenaran" (Golden Source):** Aplikasi ATS sangat bergantung pada format data. Satu skema JSON master harus selalu disertakan dalam prompt agar AI tahu persis struktur data yang masuk dan keluar.
3. **Micro-Prompting (Pecah dan Taklukkan):** Jangan meminta AI membuat seluruh halaman sekaligus. Bangun komponen per komponen (misal: "Buat form input pendidikan", lalu "Buat form input pengalaman", lalu digabung di komponen utama).
4. **Visual Grounding & UI Sederhana:** Untuk ATS, tampilannya harus minimalis. Diktekan bahwa AI tidak boleh menggunakan tata letak dua kolom, tabel, atau ikon SVG yang rumit yang dapat mengganggu *parser* ATS.
5. **Pemisahan Logika dan UI:** Selalu perintahkan AI untuk menempatkan *state management* di file terpisah dari komponen UI (*view*).

---

## 2. Pemilihan Arsitektur & Tech Stack

Karena aplikasi ini dirancang sederhana, berjalan sepenuhnya di peramban tanpa *database* atau infrastruktur *backend*, dan akan di-host secara gratis di GitHub Pages, berikut adalah *stack* yang dikunci:

* **Framework Utama:** React (v18+) + **Vite** (Sangat cepat dan AI memiliki miliaran baris kode pelatihan untuk React).
* **Styling:** **Tailwind CSS** (Ditulis secara *inline utility classes* untuk mencegah AI membuat file CSS eksternal yang berantakan).
* **Manajemen State & Penyimpanan:** **Zustand** + **LocalStorage API** (Agar draf CV pengguna tidak hilang saat *browser* di-*refresh*).
* **Mesin PDF (PDF Engine):** **CSS `@media print`** dengan fungsi `window.print()`. Ini menjamin *output* berupa teks vektor (*Text-Based PDF*) asli yang 100% bisa dibaca oleh mesin ATS, bukan berupa gambar atau kanvas.
* **Deployment:** **GitHub Pages** (Melalui folder `dist/` hasil *build* Vite).

---

## 3. Skema Data Utama (Golden JSON Schema)

JSON ini adalah nyawa dari *CV Builder*. Lampirkan skema ini setiap kali meminta AI membuat form input atau layout visual CV.

```json
{
  "$schema": "[https://json-schema.org/draft/2020-12/schema](https://json-schema.org/draft/2020-12/schema)",
  "title": "ATSCVSchema",
  "type": "object",
  "properties": {
    "personal_info": {
      "type": "object",
      "properties": {
        "full_name": { "type": "string" },
        "job_title": { "type": "string" },
        "email": { "type": "string", "format": "email" },
        "phone": { "type": "string" },
        "location": { "type": "string" },
        "linkedin_url": { "type": "string", "format": "uri" },
        "portfolio_url": { "type": "string", "format": "uri" }
      },
      "required": ["full_name", "email", "phone"]
    },
    "summary": {
      "type": "string",
      "description": "Professional summary paragraph"
    },
    "work_experience": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "company": { "type": "string" },
          "role": { "type": "string" },
          "location": { "type": "string" },
          "start_date": { "type": "string" },
          "end_date": { "type": "string" },
          "current_job": { "type": "boolean" },
          "description": {
            "type": "array",
            "items": { "type": "string" },
            "description": "Bullet points for job responsibilities/achievements"
          }
        },
        "required": ["company", "role", "start_date"]
      }
    },
    "education": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "institution": { "type": "string" },
          "degree": { "type": "string" },
          "major": { "type": "string" },
          "location": { "type": "string" },
          "start_date": { "type": "string" },
          "end_date": { "type": "string" },
          "current_education": { "type": "boolean" },
          "gpa": { "type": "string" }
        },
        "required": ["institution", "degree", "start_date"]
      }
    },
    "skills": {
      "type": "array",
      "items": { "type": "string" }
    },
    "projects": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "name": { "type": "string" },
          "role": { "type": "string" },
          "url": { "type": "string", "format": "uri" },
          "description": {
            "type": "array",
            "items": { "type": "string" }
          }
        },
        "required": ["name"]
      }
    },
    "certifications": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "name": { "type": "string" },
          "issuer": { "type": "string" },
          "issue_date": { "type": "string" }
        },
        "required": ["name", "issuer"]
      }
    }
  },
  "required": ["personal_info", "summary", "work_experience", "education", "skills"]
}