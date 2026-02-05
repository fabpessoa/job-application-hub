# 🚀 Job Application Hub

A comprehensive job application management system built with Next.js to help UX professionals analyze job postings, generate tailored artifacts, track applications, and learn from feedback.

![Job Application Hub](screenshots/homepage.png)

## ✨ Features

### 🔍 **Job Analysis**
- Paste job URLs or descriptions for instant compatibility analysis
- Automatic requirement matching against your profile
- Stakeholder needs evaluation (Recruiter, Hiring Manager, Team)
- Smart recommendations for application approach

### 📄 **Artifact Generation**
- **CV Generator** - Tailored resumes highlighting relevant experience
- **Cover Letter Generator** - Personalized letters addressing key requirements
- **Job Analysis Export** - Detailed breakdown for reference
- **Interview Prep** - Common questions and answer suggestions
- Multiple output formats: **Markdown**, **HTML**, **PDF**

### 📋 **Application Tracker**
- Track all applications in one place
- Status management (Ready → Applied → Interviewing → Offer)
- Timeline with key milestones
- Next steps and interview scheduling
- **Form Filler** - Quick copy of profile data for applications

### 💡 **Review & Learn**
- Review generated artifacts with AI feedback
- Comment system with "Apply to Memory" feature
- **Memory System** - Learned patterns improve future generations
- Success rate tracking per pattern

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS + Custom Design System
- **UI**: Custom glassmorphism components
- **Fonts**: Inter, Geist
- **Deployment**: GitHub Pages (Static Export)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/cv-maker.git

# Navigate to the app directory
cd cv-maker/app

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3000` to see the application.

### Build for Production

```bash
npm run build
```

This generates a static export in the `out/` directory.

## 📁 Project Structure

```
cv-maker/
├── app/                      # Next.js application
│   ├── src/
│   │   └── app/
│   │       ├── components/   # React components
│   │       │   ├── Header.js
│   │       │   ├── JobInput.js
│   │       │   ├── CompatibilityAnalysis.js
│   │       │   ├── ArtifactGenerator.js
│   │       │   ├── ApplicationTracker.js
│   │       │   └── ReviewSession.js
│   │       ├── globals.css   # Design system
│   │       ├── layout.js     # Root layout
│   │       └── page.js       # Main page
│   ├── .github/
│   │   └── workflows/
│   │       └── deploy.yml    # GitHub Pages deployment
│   └── next.config.mjs       # Next.js configuration
├── data/                     # Profile and job data
│   ├── profile.json
│   ├── experience.json
│   ├── skills.json
│   └── applications.json
├── generated/                # Generated artifacts
├── templates/                # CV templates
└── scripts/                  # Utility scripts
```

## 🎨 Design System

The application uses a custom dark theme with glassmorphism effects:

- **Primary**: Violet (#7c3aed)
- **Secondary**: Cyan (#06b6d4)  
- **Success**: Emerald (#10b981)
- **Background**: Deep dark (#0a0a0f)

## 📦 Deployment

### GitHub Pages

1. Push your code to GitHub
2. Enable GitHub Pages in Settings → Pages
3. Select "GitHub Actions" as source
4. The workflow will automatically build and deploy on push to `main`

Your app will be available at: `https://YOUR_USERNAME.github.io/cv-maker/`

### Manual Deployment

```bash
# Build the static export
npm run build

# The 'out' directory contains your static site
# Deploy to any static hosting service
```

## 🔄 Data Integration

The hub integrates with your existing CV maker data:

- **profile.json** - Personal information, contact, languages
- **experience.json** - Work history, achievements
- **projects.json** - Portfolio projects
- **skills.json** - Technical and soft skills
- **applications.json** - Application tracking data

## 🤖 AI Features (Coming Soon)

- Automatic job description parsing from URLs
- AI-powered compatibility scoring
- Smart artifact generation with GPT
- Interview question prediction

## 📝 License

MIT License - feel free to use and modify for your needs.

## 👤 Author

**Fabiano Pessôa**
- UX Architect & Strategist
- [LinkedIn](https://www.linkedin.com/in/fabiano-pessoa/)
- [Portfolio](https://fabpessoa.contra.com)
- [Website](https://fabianopessoa.com)

---

Built with 💜 using Next.js and deployed on GitHub Pages.
