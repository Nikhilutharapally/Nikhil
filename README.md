# 👋 Hi, I'm Nikhil Utharapally

<div align="center">

### 🚀 IT Student | Full-Stack Developer | AI Enthusiast | IoT Explorer

🎓 **B.Tech (2nd Year) Information Technology (IT)**  
📡 Building IoT-Based Smart Solutions  
📚 Full-Time Learner | Problem Solver

---

### 🌍 Languages I Speak

🇮🇳 Telugu • Hindi • English

</div>

---

## 🚀 About Me

I'm **Nikhil Utharapally**, a B.Tech (2nd Year) Information Technology student passionate about building modern software solutions and exploring emerging technologies.

I enjoy developing full-stack web applications, working on IoT-based projects, learning Artificial Intelligence, and continuously improving my programming and problem-solving skills.

> *"Every project is an opportunity to learn something new and create meaningful impact."*

---

# 🔥 Current Focus

- 🚀 Building Full-Stack Applications
- 🤖 Learning AI & Generative AI
- ☁️ Exploring Cloud Technologies
- 📡 Developing IoT Projects
- 🌱 Contributing to Open Source
- 📖 Learning System Design & DSA
- 💡 Improving Problem-Solving Skills

---

# 🛠️ Tech Stack

## 🌐 Frontend

<p>
  <img src="https://skillicons.dev/icons?i=html,css,js,react,nextjs,tailwind,bootstrap" />
</p>

## ⚙️ Backend

<p>
  <img src="https://skillicons.dev/icons?i=nodejs,express,python,fastapi" />
</p>

## 🗄️ Database

<p>
  <img src="https://skillicons.dev/icons?i=mysql,mongodb,postgresql" />
</p>

## ☁️ Cloud & Tools

<p>
  <img src="https://skillicons.dev/icons?i=git,github,vscode,vercel,firebase,docker" />
</p>

## 📡 IoT & Embedded

<p>
  <img src="https://skillicons.dev/icons?i=arduino,raspberrypi,c,cpp" />
</p>

---

# 📊 GitHub Stats

<p align="center">

<img height="180em" src="https://github-readme-stats.vercel.app/api?username=YOUR_GITHUB_USERNAME&show_icons=true&theme=tokyonight"/>

<img height="180em" src="https://github-readme-stats.vercel.app/api/top-langs/?username=YOUR_GITHUB_USERNAME&layout=compact&theme=tokyonight"/>

</p>

---

# 🔥 GitHub Streak

<p align="center">

<img src="https://github-readme-streak-stats.herokuapp.com/?user=YOUR_GITHUB_USERNAME&theme=tokyonight"/>

</p>

---

# 📈 Contribution Graph

<p align="center">

<img src="https://github-readme-activity-graph.vercel.app/graph?username=YOUR_GITHUB_USERNAME&theme=tokyo-night"/>

</p>

---

# 🚀 Featured Projects

## 🍽️ Digital Restaurant Menu

A modern QR-based restaurant menu website featuring:

- 🔐 Secure Admin Panel
- 🖼️ Dish Image Upload
- 💾 Local Storage Support
- 📱 Responsive Design

---

## 📡 Automatic Pothole Detection System

IoT-based smart road monitoring system using:

- Arduino
- GPS Module
- MPU6050 Sensor
- LCD Display

---

## 🤖 AI Projects

- AI Automation
- Prompt Engineering
- Generative AI Experiments

---

# 🎯 Currently Learning

- ⚛️ Next.js
- 🤖 Artificial Intelligence
- 🧠 Machine Learning
- ☁️ AWS & Cloud Computing
- 🏗️ System Design
- 🐳 Docker

---

# 🌐 Connect With Me

📧 **Email:** your-email@gmail.com

💼 **LinkedIn:** https://linkedin.com/in/YOUR_USERNAME

💻 **GitHub:** https://github.com/YOUR_GITHUB_USERNAME

🌐 **Portfolio:** Coming Soon 🚀

---

# 💭 Developer Philosophy

> **"Code. Learn. Build. Repeat."**

> **"Success comes from continuous learning and consistent effort."**

---

<div align="center">

### ⭐ Thanks for visiting my profile! ⭐

**Happy Coding! 🚀**

</div>
# Mehfil — Dum Kitchen, Hyderabad

A single-page scrolling restaurant menu website. Built with HTML5, Tailwind CSS (via CDN), and vanilla JavaScript — no build step, no dependencies to install.

## Project structure

```
mehfil-website/
├── index.html   All markup, styles, and behavior (single file)
└── README.md    This file
```

## Run it locally

Just open `index.html` in any browser — no server required.

For live-reload while editing, you can optionally serve it:

```bash
# Python
python3 -m http.server 8000

# Node
npx serve .
```

Then visit http://localhost:8000

## Customize it

- **Restaurant name / tagline** — edit the `<h1>` and tagline text inside the `#home` section near the top of `index.html`.
- **Menu items** — edit the `items` array near the bottom of the `<script>` tag. Each item is:
  ```js
  {name:"Dish name", desc:"Short description", price:299, veg:true, cat:"starters"}
  ```
  Categories in use: `starters`, `salads`, `veg-main`, `nonveg-main`, `biryani`, `chinese`, `fastfood`, `drinks`, `desserts`.
- **Contact details** — phone, email, WhatsApp number, and address are in the `#contact` section. Update the `tel:`, `mailto:`, and `wa.me` links (replace `919876543210` with your WhatsApp number in international format, no `+` or spaces).
- **Map** — the Google Maps embed URL in `#contact` uses a text query (`q=Banjara Hills, Hyderabad...`). Replace the query with your own address, or swap in an embed URL copied from Google Maps' own "Share > Embed a map" tool.
- **Social links** — Instagram/Facebook URLs are in the footer area of `#contact`.
- **Colors / fonts** — all defined as CSS variables at the top of the `<style>` block (`--maroon-deep`, `--gold`, etc.) and the Google Fonts `<link>` tag.

## Deploy

Any static host works since it's a single HTML file:

- **GitHub Pages** — push this folder to a repo, enable Pages on the `main` branch.
- **Netlify** — drag and drop this folder onto https://app.netlify.com/drop
- **Vercel** — `vercel deploy` from inside this folder (or drag-and-drop on vercel.com/new).

## QR code

Once deployed, generate a QR code pointing at your live URL (e.g. via https://www.qr-code-generator.com) and print it for tables — that's the intended entry point for this layout.
