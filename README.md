# ⚡ Nota Kilat — Web Invoice Generator

A simple, modern, bilingual (**Indonesian & English**), and mobile-responsive invoice generator web application with a real-time A4 live preview. Built **100% client-side** with no backend required—all business profile settings, logos, signatures, stamps, and language preferences are stored securely in your browser's `localStorage`.

🔗 **Live Demo:** [https://notaku-coral.vercel.app/](https://notaku-coral.vercel.app/)

---

## ✨ Key Features

- **Split-Screen Live Preview:** Transaction input form on the left with a real-time A4 invoice preview on the right.
- **Bilingual Support (`ID | EN`):** Quick language toggle in the navbar to switch the UI, invoice preview/PDF output, and WhatsApp message drafts between Indonesian *(default)* and English.
- **Customizable Business Profile (`localStorage`):** Update your business name, address, WhatsApp number, bank account details, terms & conditions, and authorized signer via the **Business Profile** modal without editing any code.
- **Logo, Signature & Stamp Upload:**
  - Upload a business logo (PNG/JPG/WebP, max 1.5 MB).
  - Add a digital signature by **drawing directly on the canvas** (mouse/touchscreen) or **uploading an image file** (max 1 MB).
  - Upload an **optional business stamp/seal** that automatically overlaps slightly on the right side of the signature area with a transparent blend effect.
- **Automatic Calculations:** Instantly computes item subtotals, discounts (%), taxes (%), down payments (DP), and remaining balance due using Rupiah (`IDR`) formatting and localized dates.
- **Print-Ready PDF Export:** Print or save clean A4-sized PDF invoices (`window.print()` with `print:hidden` rules applied to the navbar and form).
- **WhatsApp Integration:** Automatically generates a pre-filled billing message draft with payment details linking directly to `wa.me` using the client's phone number.
- **Responsive Design:** Optimized for both mobile devices and desktop screens.

---

## 🛠️ Tech Stack

- **Frontend:** [React](https://react.dev/) + [Vite](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Fonts:** Plus Jakarta Sans, Inter, and JetBrains Mono (Google Fonts)
- **Storage:** Browser `localStorage`
- **Deployment:** [Vercel](https://vercel.com/)

---

## 📁 Project Structure

```text
src/
├── config/
│   ├── businessConfig.js          # Default initial application configuration
│   └── translations.js            # Indonesian (id) & English (en) translation dictionary
├── components/
│   ├── InvoiceForm.jsx            # Input form for transaction, client, items & discounts
│   ├── InvoicePreview.jsx         # A4 invoice preview, signature/stamp & PDF print layout
│   └── BusinessSettingsModal.jsx  # Modal for business profile, logo, signature & stamp settings
├── App.jsx                        # Main state, language toggle, calculations, WhatsApp & PDF trigger
├── index.css                      # Tailwind v4 configuration & A4 print media rules
└── main.jsx                       # React entry point
🚀 Running Locally
Clone the repository:

Bash
git clone [https://github.com/tahta19/nota-kilat.git](https://github.com/tahta19/nota-kilat.git)
cd nota-kilat
Install dependencies:

Bash
npm install
Start the development server:

Bash
npm run dev
Open in your browser:
Navigate to http://localhost:5173.

📦 Build & Deploy to Vercel
Push your code to your GitHub repository.

Go to Vercel, click Add New Project, and import the nota-kilat repo.

Keep the default Vite settings (npm run build, output directory dist), then click Deploy.

(Optional) Customize your .vercel.app subdomain under Settings → Domains.
