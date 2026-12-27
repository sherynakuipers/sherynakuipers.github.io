# Personal website

My personal website, where I introduce myself as a software engineer. The theme is growth: a plant grows as you scroll, skills are leaves in a garden, and you can get to know me by exploring a web of facts.

## Pages

- **Home**: an introduction with short summaries of the other pages
- **About**: my professional life and ambitions, and my personal life as a small game where you explore a terrarium as a gecko
- **Facts**: the same personal facts in an interactive web, for visitors who want to skip the game
- **Resume**: work, education, associations, certificates and a skills garden
- **GitHub**: my profile and latest projects, loaded live from GitHub

The site has a light and a dark mode, works on phones and respects the reduced motion setting.

## Built with

React, Vite, Material UI, Motion and React Router. The site runs on GitHub Pages.

## Getting started

You need Node 24. Or open the repo in VS Code and choose **Reopen in Container**, which sets everything up for you. That needs Docker and the Dev Containers extension.

```bash
cd frontend
npm install
npm run dev
```

Then open http://127.0.0.1:5173.

## Publishing

Every push to `main` is checked, built and published by the workflow in `.github/workflows/deploy.yml`.

## Editing the content

All text lives in JSON files in `frontend/src/content`, so no code changes are needed.

| File | Content |
|---|---|
| `site.json` | Name, job title and social links. The GitHub page loads the account in `githubUrl` |
| `pages.json` | Navigation links |
| `home.json` | Homepage |
| `professional.json` | Professional life page |
| `personal.json` | Personal life and facts pages |
| `web.json` | Facts in the interactive web and the terrarium |
| `terrarium.json` | Text in the terrarium and where the objects are hidden |
| `resume.json` | Work, education, associations and certificates |
| `skills.json` | Skills garden |
| `github.json` | Text on the GitHub page |
| `contact.json` | Contact page, which is not on the site yet |
| `notFound.json` | 404 page |

Colours and fonts are in `frontend/src/theme.js`.

## Later

- Improve the readability of the codebase
