# 🎓 College & University Website

**Responsive Higher Education Landing Page & Campus Portal**

[![React](https://img.shields.io/badge/React-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646cff?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-f7df1e?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

A modern, responsive college and university landing page built with React and Vite. Designed around a modular component architecture with dedicated stylesheets per section, it showcases academic programs, campus facilities, student testimonials, an interactive video player modal, and a student inquiry contact form.

---

## 🖼️ Preview

![College Website Preview](./src/assets/college_page.png)

---

## ✨ Key Features

- **Responsive Navigation & Hero (`Navbar`, `Hero`):** Sticky navigation bar with mobile drawer toggle and full-width hero banner with call-to-action routing.
- **Academic Program Showcase (`Programs`):** Interactive program cards featuring degree previews, custom icons, and hover overlays.
- **Interactive Campus Video Modal (`About`, `VideoPlayer`):** Institutional overview paired with a custom overlay video player modal (`college-video.mp4`) that opens on play-button click and dismisses cleanly on backdrop click.
- **Campus Photo Gallery (`Campus`):** Visual grid highlighting university infrastructure, labs, and student life.
- **Student Testimonials Carousel (`Testimonials`):** Interactive horizontal slider with previous/next navigation controls displaying alumni and student reviews.
- **Admissions & Inquiry Form (`Contact`, `Footer`):** Direct contact section displaying campus address, email, and phone details alongside a message submission form.
- **Reusable Section Headers (`Title`):** Consistent typography and subtitle component shared across page sections.

---

## 🛠️ Tech Stack

- **Frontend:** React
- **Build Tool:** Vite
- **Styling:** Modular Component CSS (`Component.css` + global `index.css`)
- **Code Quality:** ESLint

---

## 📂 Project Structure

```text
college-website/
├── src/
│   ├── assets/                 # Hero banners, gallery photos, icons, & campus video
│   ├── components/
│   │   ├── About/              # University overview & video trigger
│   │   ├── Campus/             # Campus photo gallery grid
│   │   ├── Contact/            # Contact details & inquiry form
│   │   ├── Footer/             # Page footer & legal links
│   │   ├── Hero/               # Full-bleed landing banner
│   │   ├── Navbar/             # Responsive top navigation bar
│   │   ├── Programs/           # Academic degree cards
│   │   ├── Testimonials/       # Student review carousel
│   │   ├── Title/              # Reusable section heading component
│   │   └── VideoPlayer/        # Modal HTML5 video player
│   ├── App.jsx                 # Main page assembly & video modal state
│   ├── index.css               # Global resets, typography, & container utilities
│   └── main.jsx                # React DOM root
├── .eslintrc.cjs               # ESLint rules configuration
├── index.html                  # HTML entry template
├── vite.config.js              # Vite bundler configuration
└── package.json
```

---

## 🚀 Local Development

### 1. Clone the repository
```bash
git clone [https://github.com/Yeshwanth-kr/college-website.git](https://github.com/Yeshwanth-kr/college-website.git)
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

## 👤 Author

**V Yeshwanth Krishna**  
- Portfolio: [yeshwanth.net](https://yeshwanth.net)  
- GitHub: [@Yeshwanth-kr](https://github.com/Yeshwanth-kr)  
- LinkedIn: [linkedin.com/in/yeshwanth-kr](https://linkedin.com/in/yeshwanth-kr)
