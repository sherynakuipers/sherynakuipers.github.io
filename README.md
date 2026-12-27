# Personal website

My personal website, where I introduce myself as a software engineer. The theme is growth: a plant grows as you scroll, skills are leaves in a garden, and you can get to know me by exploring a web of facts.

## Pages

- **Home**: an introduction with short summaries of the other pages
- **About**: who I am, with an interactive web of facts about me
- **Resume**: work, education, associations, certificates and a skills garden
- **GitHub**: my profile and latest projects, loaded live from GitHub
- **Contact**: a form for small software projects (coming soon)

The site has a light and a dark mode, works on phones and respects the reduced motion setting.

## Built with

- **Frontend**: React, Vite, Material UI, Motion and React Router
- **Backend**: Python and FastAPI

## Getting started

The easiest way is to open the repo in VS Code and choose **Reopen in Container**. This needs Docker and the Dev Containers extension. The container comes with Python, Node and the backend packages.

Without the container, you need Python 3.11 and Node 20, and you install the backend packages yourself:

```bash
cd backend
pip install -r requirements.txt
```

Start the backend:

```bash
cd backend
uvicorn app.main:app --reload
```

Start the frontend in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Then open http://127.0.0.1:5173.

The GitHub page shows the `sherynakuipers` account by default. Set the `GITHUB_USERNAME` environment variable to load another profile.

## Editing the content

All text lives in JSON files in `frontend/src/content`, so no code changes are needed.

| File | Content |
|---|---|
| `site.json` | Name, job title and social links |
| `pages.json` | Navigation links |
| `home.json` | Homepage |
| `about.json` | Introduction on the About page |
| `web.json` | Facts in the interactive web |
| `resume.json` | Work, education, associations and certificates |
| `skills.json` | Skills garden |
| `github.json` | Text on the GitHub page |
| `contact.json` | Contact page and form fields |
| `notFound.json` | 404 page |

Colours and fonts are in `frontend/src/theme.js`.
