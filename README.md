# 🎓 College & University Website

**Responsive Higher Education Landing Page & Campus Portal**

[![Live Demo](https://img.shields.io/badge/Live-college--website.yeshwanth.net-4f46e5?style=flat-square&logo=vercel&logoColor=white)](https://college-website.yeshwanth.net/)
[![React](https://img.shields.io/badge/React_19-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646cff?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Docker](https://img.shields.io/badge/Docker-2496ed?style=flat-square&logo=docker&logoColor=white)](https://www.docker.com/)
[![GitHub Actions](https://img.shields.io/badge/CI%2FCD-GitHub_Actions-2088ff?style=flat-square&logo=githubactions&logoColor=white)](https://github.com/Yeshwanth-kr/college-website/actions)
[![Lighthouse](https://img.shields.io/badge/Lighthouse-4x100-10b981?style=flat-square&logo=lighthouse&logoColor=white)](https://pagespeed.web.dev/)

A responsive college and university landing page built with React and Vite. Designed around a modular component architecture with dedicated stylesheets per section, it showcases academic programs, campus facilities, student testimonials, an interactive video player modal, and a student inquiry contact form.

🔗 **Live Application:** [college-website.yeshwanth.net](https://college-website.yeshwanth.net/)

---

## 🖼️ Preview

![College Website Preview](./public/college-1100.webp)

---

## ✨ Key Features

- **Responsive Navigation & Hero (`Navbar`, `Hero`):** Sticky navigation bar with mobile drawer toggle, smooth anchor scrolling via `react-scroll`, and a full-width hero banner with call-to-action routing.
- **Academic Program Showcase (`Programs`):** Interactive program cards featuring degree previews, custom icons, and hover overlays.
- **Interactive Campus Video Modal (`About`, `VideoPlayer`):** Institutional overview paired with a custom overlay video player modal (`college-video.mp4`) that opens on play-button click and dismisses cleanly on backdrop click.
- **Campus Photo Gallery (`Campus`):** Visual grid highlighting university infrastructure, labs, and student life.
- **Student Testimonials Carousel (`Testimonials`):** State-driven horizontal slider with previous/next navigation controls displaying alumni and student reviews.
- **Admissions & Inquiry Form (`Contact`, `Footer`):** Direct contact section displaying campus address, email, and phone details alongside a message submission form.
- **Reusable Section Headers (`Title`):** Consistent typography and subtitle component shared across page sections.
- **SEO & Agentic Discovery Ready:** Configured with structured `WebSite` JSON-LD, Open Graph/Twitter preview cards, `sitemap.xml`, `robots.txt`, `llms.txt`, and an ARD v0.91 `.well-known/ard.json` manifest.

---

## 🛠️ Tech Stack & DevOps

- **Frontend:** React 19, `react-scroll`, Modular Component CSS (`Component.css` + global `index.css`)
- **Build & Tooling:** Vite, ESLint (Flat Config)
- **Containerization:** Multi-stage Docker build (`node:22-alpine` -> hardened `nginx:stable-alpine`) & Docker Compose
- **CI/CD & Quality Gates:** GitHub Actions (ESLint `--max-warnings 0`, Vite production build, Trivy security scanning, Vercel CLI deployment, and Lighthouse CI audits)
- **Dependency Automation:** Dependabot weekly updates (`npm`, `github-actions`, `docker`) with automated PR squash-merging

---

## 📂 Project Structure

```text
college-website/
├── .github/
│   ├── workflows/                      # CI/CD, security checks, Vercel deploy & Lighthouse CI
│   └── dependabot.yml                  # Automated weekly dependency & Docker image updates
├── public/
│   ├── .well-known/
│   │   └── ard.json                    # Agentic Resource Discovery (ARD v0.91) manifest
│   ├── apple-touch-icon.png            # iOS home screen icon (180x180)
│   ├── college-1100.webp               # Open Graph & Twitter social preview banner
│   ├── favicon-96x96.png               # High-DPI PNG favicon
│   ├── favicon.ico                     # Multi-size legacy ICO favicon
│   ├── llms.txt                        # LLM & AI agent documentation
│   ├── robots.txt                      # Crawler directives
│   ├── site.webmanifest                # Web App Manifest
│   ├── sitemap.xml                     # XML sitemap
│   ├── web-app-manifest-192x192.png    # PWA maskable icon (192x192)
│   └── web-app-manifest-512x512.png    # PWA maskable icon (512x512)
├── src/
│   ├── assets/                         # Hero banners, gallery photos, icons, & campus video
│   ├── components/
│   │   ├── About/                      # University overview & video trigger
│   │   ├── Campus/                     # Campus photo gallery grid
│   │   ├── Contact/                    # Contact details & inquiry form
│   │   ├── Footer/                     # Page footer & legal links
│   │   ├── Hero/                       # Full-bleed landing banner
│   │   ├── Navbar/                     # Responsive top navigation bar
│   │   ├── Programs/                   # Academic degree cards
│   │   ├── Testimonials/               # Student review carousel
│   │   ├── Title/                      # Reusable section heading component
│   │   └── VideoPlayer/                # Modal HTML5 video player
│   ├── App.jsx                         # Main page assembly & video modal state
│   ├── index.css                       # Global resets, typography, & container utilities
│   └── main.jsx                        # React 19 DOM entry point
├── docker-compose.yml                  # Local container orchestration with healthcheck
├── Dockerfile                          # Multi-stage Node + Nginx production container build
├── eslint.config.js                    # ESLint flat configuration
├── index.html                          # SEO metadata, PWA links & JSON-LD schema
├── package.json
├── vercel.json                         # SPA routing rewrites & security/cache headers
└── vite.config.js                      # Vite bundler configuration
```

---

## 🚀 Local Development

### 1. Clone the repository
```bash
git clone https://github.com/Yeshwanth-kr/college-website.git
cd college-website
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

### 4. Lint and build for production
```bash
npm run lint
npm run build
```

---

## 🐳 Docker Deployment

Build and run the production Nginx container locally via Docker or Docker Compose:

```bash
# Using Docker Compose
docker compose up -d --build

# Or using Docker CLI directly
docker build -t college-website:latest .
docker run -d -p 8080:80 --name college-website college-website:latest
```

The application will be available at `http://localhost:8080`.

---

## ⚙️ CI/CD & Quality Automation

- **Pull Request & Push Checks:** Every commit runs `npm ci`, ESLint (`--max-warnings 0`), a Vite production build, and a Trivy vulnerability scan.
- **Production Pipeline:** Merges to `main` deploy to Vercel via CLI and run automated **Lighthouse CI** audits against `https://college-website.yeshwanth.net/`.
- **Branch Protection:** `main` is protected by a strict ruleset requiring up-to-date branches and passing status checks before merging.

---

## 👤 Author

**V Yeshwanth Krishna**  
- Portfolio: [yeshwanth.net](https://yeshwanth.net)  
- GitHub: [@Yeshwanth-kr](https://github.com/Yeshwanth-kr)  
- LinkedIn: [linkedin.com/in/yeshwanth-kr](https://linkedin.com/in/yeshwanth-kr)