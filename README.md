# GlyphMax — Software & Project Engineering

**GlyphMax** is a responsive **React + Vite** freelance engineering showcase website designed for both **students** and **growing businesses**. It highlights the domains GlyphMax delivers, provides a direct project request workflow via Google Forms, and showcases upcoming project blueprints with placeholder demo slots.

---

## Key Features

- **Full-Screen Responsive Sections**:
  1. **Home (`#home`)**: Hero introduction with direct Google Form CTA and a **How GlyphMax Works** 4-step client delivery card (*Discuss -> Blueprint -> Build -> Support*).
  2. **Domains (`#domains`)**: Showcases all 7 core engineering domains with color-coded architectural cards:
     - Websites
     - Web Apps & Software
     - Android Apps
     - Billing & Inventory
     - Management Systems
     - AI Solutions
     - Academic Project Guidance for Students
  3. **Projects We Will Build (`#projects`)**: Horizontal scrollable project blueprint cards with tech stack badges and empty demo slots ready to link live demos as builds are completed.
- **Light & Dark Theme Toggle**: Accessible via the round theme toggle button in the navbar (persisted in `localStorage`).
- **Google Form Integration**: Direct project inquiry routing via `https://forms.gle/aa8qMrcv8CLQMygn6` without requiring any backend or database.
- **Responsive Design**: Optimized for desktop, laptop, tablet, and mobile viewports (with a collapsible mobile navigation drawer).

---

## Tech Stack

- **Frontend**: React 18, Vite 6
- **Icons**: `lucide-react`
- **Styling**: Custom CSS with CSS variables (`Light` / `Dark` themes) and Google Fonts (`Syne`, `Plus Jakarta Sans`, `JetBrains Mono`)

---

## Project Structure

```text
Web-Site/
├── frontend/
│   ├── index.html                  # HTML entry point & typography imports
│   ├── package.json                # Dependencies and npm scripts
│   ├── vite.config.js              # Vite configuration
│   └── src/
│       ├── main.jsx                # React root mount
│       ├── App.jsx                 # Main layout (Home, Domains, Projects)
│       ├── index.css               # Light/Dark themes, animations, responsive styles
│       └── config/
│           └── siteConfig.js       # Brand info, Google Form URL, domains, and projects
├── .gitignore
└── README.md
```

---

## Getting Started (Run Locally)

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ or v20+ recommended)
- `npm`

### 1. Clone the Repository
```bash
git clone https://github.com/G-Mugilarasu/GlyphMax.git
cd GlyphMax/frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```
Open the local URL printed by Vite (typically `http://localhost:5173`).

### 4. Build for Production
```bash
npm run build
```
The production-ready static bundle is generated inside `frontend/dist/`.

---

## Customizing Content

All studio details, domains, project cards, and links are centralized in `frontend/src/config/siteConfig.js`:
- **`SITE_CONFIG`**: Update `studioName`, `tagline`, `teamSummary`, or `googleFormUrl`.
- **`DOMAINS_AND_STACKS`**: Add, edit, or reorder service domains.
- **`PLANNED_PROJECTS`**: Add upcoming projects or paste a live `demoUrl` once a project demo is ready.
