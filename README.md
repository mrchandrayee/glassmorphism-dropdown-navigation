# Glassmorphism Dropdown Navigation Menu

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/glassmorphism-dropdown-navigation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A complete responsive HTML/CSS/JavaScript reconstruction of the 18.43-second screen recording.

## What is in the video

- A dark translucent glass navigation bar.
- Brand logo on the left.
- Explore dropdown with three items: **Dark Themes**, **Glass Effects**, **UI Patterns**.
- Showcase and Contact navigation links.
- Purple **Join Now** call-to-action.
- Abstract blue, teal and purple curved-gradient background.
- Dropdown shown open and hover-highlighted in the recording.

## CSS visible in the recording

The video clearly shows these declarations (formatting normalized):

```css
:root {
  /* We use semi-transparent black for the glass effect */
  --glass-bg: rgba(10, 10, 10, 0.75);
  --dropdown-bg: linear-gradient(145deg, #1a1a1a, #0a0a0a);
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 8%;
  background: var(--glass-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.dropdown { position: relative; }

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 15px;
  background: var(--dropdown-bg);
  border: 1px solid var(--border);
  border-radius: 12px;
  min-width: 200px;
  padding: 8px;
}
```

The recording also shows the button styling: purple accent background, white text, `12px 30px` padding and `8px` border radius, plus a hover brightness and shadow effect.

## Included interactions

- Click Explore to toggle the dropdown.
- Hover and keyboard focus reveal the dropdown on desktop.
- Click outside or press Escape to close it.
- Dropdown links have hover/focus highlight.
- Responsive mobile navigation toggle.
- Mobile dropdown expands within the navigation panel.

## Run locally

No build tools or dependencies required.

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Project files

```text
glassmorphism-dropdown-navigation/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Accuracy note

The CSS variables, navbar declarations, dropdown declarations, labels, button styling and overall visual treatment are transcribed or closely read from the recording. The complete page layout, background waves, responsive menu and JavaScript interactions are reconstructed to make the design runnable; they are not claimed to be the original author's verbatim source.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
