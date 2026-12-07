# JSON-Driven Personal Portfolio Website

**Author:** John Noe O. Gonzales | **Course:** IT 110 Final Project - Web Systems and Technologies, Caraga State University

## Description

A responsive personal portfolio featuring my profile, skills, education, projects, and contact links. Content is stored in `data/portfolio.json`; JavaScript loads it with `fetch()` and builds the page, while `index.html` provides the structure.

## Links

- **Repository:** [github.com/Johnnoe332211/personal-portfolio](https://github.com/Johnnoe332211/personal-portfolio)
- **Live site:** [johnnoe332211.github.io/personal-portfolio](https://johnnoe332211.github.io/personal-portfolio/)
- **MineSafe project:** [github.com/Johnnoe332211/minesafe-nuxt](https://github.com/Johnnoe332211/minesafe-nuxt)

## Technologies

- HTML5 semantic elements
- CSS3, including Flexbox, Grid, and responsive media queries
- Vanilla JavaScript, Fetch API, async/await, and DOM manipulation
- JSON
- GitHub Pages

## Features

- Profile, skills, projects, education, and social links loaded from JSON
- Loading state, visible error state, and retry button
- Light/dark theme saved with `localStorage`
- Responsive mobile navigation
- Project filters generated from project categories
- Current-section navigation highlight and back-to-top button
- Keyboard focus styles and reduced-motion support

## Folder structure

```text
personal-portfolio/
├── index.html
├── README.md
├── data/
│   └── portfolio.json
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── calculator.png
    ├── profile.jfif
    ├── project3.svg
    └── student-records-project.png
```

## Run locally

`fetch()` does not work when opening the page directly with `file://`. Start a local server from this folder:

```sh
python -m http.server 8000
```

Then open http://localhost:8000.

## Adding content

Edit `data/portfolio.json` to update the profile, skills, projects, education, and social links. Keep the JSON valid and use paths relative to this repository for images.

## Screenshots

Project preview images are included in `images/`. Full-page desktop and mobile screenshots can be added here when captured.
