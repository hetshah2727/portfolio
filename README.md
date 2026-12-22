# Het Shah · Portfolio

Personal portfolio of Het Shah, AI/ML Engineer.

**Live:** https://het-shah-portfolio-bice.vercel.app

A static, scroll-driven site in seven chapters: intro, about and education, experience, projects (one screen each), skills, certifications and contact.

## Run locally

No build step. Serve the folder with any static server:

```
python -m http.server 5500
```

and open http://localhost:5500.

## Deploy

The repo is connected to Vercel. Every push to `main` deploys to production.

## Files

- `index.html`: markup for all seven chapters
- `styles.css`: layout, colours and the mobile fallback
- `script.js`: scene transitions, project screens, skills physics and the contact form
- `assets/`: photos, certificate issuer logos and the resume PDF
