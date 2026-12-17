# Benedict Borja — Personal Portfolio

A responsive React + Vite portfolio website with a light/dark theme toggle.

## Requirements
- Node.js (LTS recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Personalize before publishing

1. Replace `public/profile.webp` if you want to use a different portrait.
2. In `src/App.jsx`, update the email address `your.email@example.com`.
3. Replace the LinkedIn placeholder URL with your actual profile.
4. Check each project description and repository link. The ELPAN repository link is included; other placeholder links should be replaced or removed.
5. Add your resume as `public/resume.pdf` and add a resume link if desired.
6. Confirm that the listed technologies accurately reflect your experience.

## AI Use Declaration

The footer includes a declaration explaining that AI tools were used for brainstorming, content refinement, and coding assistance. Edit it to accurately describe your actual use.

## Notes
- Styling uses regular CSS; Tailwind is not used.
- Theme preference is stored in the browser's local storage.
- The portrait is loaded from `/profile.webp`.
