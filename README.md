Markdown
# ⚡ Nota Kilat — Web Invoice Generator

A simple, modern, bilingual (**Indonesian & English**), and mobile-responsive invoice generator web application with a real-time A4 live preview. Built **100% client-side** with no backend required—all business profile settings, logos, signatures, stamps, onboarding status, and language preferences are stored securely in your browser's `localStorage`.

🔗 **Live Demo:** [https://notaku-coral.vercel.app/](https://notaku-coral.vercel.app/)

---

## ✨ Key Features

- **Split-Screen Live Preview with Clear UX Hierarchy:**
  - **Edit Mode (`Indigo` accent):** Clean input form on the left clearly labeled for editing transactions, clients, items, and discounts.
  - **Live A4 Preview (`Emerald` badge + elevated paper canvas):** Real-time A4 invoice preview on the right so users can instantly distinguish the editing area from the print-ready PDF layout.
- **Interactive Onboarding / Tutorial Modal:** First-time visitors are greeted with a quick 4-step guided tour (with a **Skip Tour** option) stored in `localStorage`. Users can replay it anytime via the help (`?`) button in the navbar.
- **Bilingual Support (`ID | EN`):** Centralized dictionary (`translations.js`) with a quick language toggle in the navbar to switch the entire UI, onboarding guide, invoice preview/PDF output, and WhatsApp message drafts between Indonesian *(default)* and English.
- **Customizable Business Profile (`localStorage`):** Update your business name, address, WhatsApp number, bank account details, terms & conditions, and authorized signer via the **Business Profile** modal without editing any code.
- **Logo, Signature & Stamp Upload:**
  - Upload a business logo (PNG/JPG/WebP, max 1.5 MB).
  - Add a digital signature by **drawing directly on the canvas** (mouse/touchscreen) or **uploading an image file** (max 1 MB).
  - Upload an **optional business stamp/seal** that automatically overlaps slightly on the right side of the signature area with a transparent blend effect (`mix-blend-multiply`).
- **Automatic Calculations:** Instantly computes item subtotals, discounts (%), taxes (%), down payments (DP), and remaining balance due using Rupiah (`IDR`) formatting and localized dates.
- **Print-Ready PDF Export:** Print or save clean A4-sized PDF invoices (`window.print()` with `print:hidden` rules applied to the navbar, badges, modals, and form).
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
│   └── translations.js            # Centralized Indonesian (id) & English (en) dictionary
├── components/
│   ├── InvoiceForm.jsx            # Input form with Indigo "Edit Mode" UX styling
│   ├── InvoicePreview.jsx         # A4 invoice preview, signature/stamp overlap & PDF layout
│   ├── BusinessSettingsModal.jsx  # Modal for business profile, logo, signature & stamp settings
│   └── OnboardingModal.jsx        # 4-step interactive onboarding/tutorial modal
├── App.jsx                        # Main state, language toggle, onboarding, WA & PDF triggers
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

📝 Notes
Since the app relies on localStorage, your Business Profile, logo, signature, stamp, onboarding state, and language preference are stored locally on each device/browser and are never sent to any server.

The Send WhatsApp button uses the https://wa.me/ URL scheme to automatically pre-fill a text message draft. To send the actual PDF file, click Download PDF / Print first, then attach the saved PDF file directly in the WhatsApp chat.
