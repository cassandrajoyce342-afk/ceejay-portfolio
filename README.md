# Ceejay — Personal Portfolio Website

A responsive, multi-page developer and UI/UX portfolio built with **Next.js (App Router)**, **React**, and **Tailwind CSS** for **ADV101**. Designed around a warm, cohesive sunlight palette with full Light and Dark mode support, reusable prop-driven components, dynamic project filtering, and a downloadable resume.

## Live Demo & Repository

- **Live Website:** [Add your Vercel URL here after deploying]
- **GitHub Repository:** https://github.com/cassandrajoyce342-afk/ceejay-portfolio

## Features

- **Multi-Page Navigation:** Clean routing across **Home**, **About**, **Projects**, and **Contacts** with a shared sticky `Navbar` and `Footer`.
- **Light & Dark Theme Toggle:** Persistent sunlight/dark theme switcher powered by `useState` and `useEffect` (`localStorage`).
- **Dynamic Project Category Filtering:** Filter coursework projects by category (`All`, `Game Development`, `Web Design`) using `useState` and `useMemo`.
- **Data-Driven Components:** Projects (`data/projects.js`) and technical skills (`data/skills.js`) are mapped dynamically into reusable `ProjectCard` and `SkillBadge` components via props.
- **Validated Contact Form:** Interactive message form with client-side required field and email format validation.
- **Downloadable Resume:** Direct view and download access to `resume.pdf` from both the Home and About pages.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Library:** React (`useState`, `useEffect`, `useMemo`)
- **Styling:** Tailwind CSS & Custom CSS Variables (`globals.css`)
- **Deployment:** Vercel
- **Version Control:** Git & GitHub

## Project Structure

```text
ceejay/
├── app/
│   ├── about/page.js        # Bio, career goals, skills list, and resume download
│   ├── contact/page.js      # Contact information and validated inquiry form
│   ├── projects/page.js     # Filterable showcase of academic projects
│   ├── globals.css          # Light/dark theme variables and custom button styles
│   ├── layout.js            # Root layout with Navbar and Footer
│   └── page.js              # Home hero section with CTA buttons and avatar
├── components/
│   ├── Footer.js            # Persistent site footer
│   ├── Navbar.js            # Navigation bar with active link indicator and theme toggle
│   ├── ProjectCard.js       # Reusable card component for project items
│   ├── SectionTitle.js      # Reusable section heading component
│   └── SkillBadge.js        # Reusable badge component for skill name and level
├── data/
│   ├── projects.js          # Project entries with tools, descriptions, and categories
│   └── skills.js            # Technical skills and proficiency levels
├── hooks/                   # Custom React hooks
└── public/
    ├── avatar.jpg           # Profile illustration
    ├── hci/                 # Assets for the HCI101 Bakery Store project
    └── resume.pdf           # Printable PDF resume