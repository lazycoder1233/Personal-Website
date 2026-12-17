# Personal Portfolio Website

A personal portfolio website built to showcase my background, technical skills, projects, and experience as a Computer Science student. It serves as an online profile where visitors can learn more about me and explore the projects I have worked on.

## About Me

I am a Bachelor of Science in Computer Science student at the University of the Philippines Los Baños. I am interested in front-end development, UI/UX design, and web technologies. I aim to continuously improve my programming skills by working on projects and learning new technologies.

## Features

- **Responsive Design** – Supports desktop, tablet, and mobile screens.
- **Light and Dark Mode** – Allows visitors to switch between themes.
- **About Section** – Provides a short introduction and background.
- **Skills Section** – Displays my technical skills and areas of interest.
- **Projects Section** – Showcases selected academic and personal projects.
- **Education Section** – Presents my educational background.
- **Contact Section** – Provides ways to get in touch.
- **Personal Profile** – Includes a personal photograph and introduction.

## Technologies Used

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Lucide React

## Featured Projects

### 1. AI Pathfinding Benchmark
**Role:** Frontend and Backend Developer

A project focused on implementing and comparing pathfinding algorithms, including Breadth-First Search (BFS), Depth-First Search (DFS), Uniform Cost Search (UCS), and A*.

### 2. Web-Based LOLCODE Interpreter
**Role:** Backend Developer

A browser-based interpreter for the LOLCODE programming language, with features for processing and executing LOLCODE programs.

### 3. Farm-to-Table E-Commerce Platform
**Role:** Frontend Developer

An e-commerce platform that connects farmers and buyers, providing an online platform for browsing and purchasing agricultural products.

### 4. ELPAN – Elbi Food Sharing
**Role:** Frontend and Backend Developer

A food-sharing application developed to help connect people and facilitate food sharing within the community.

**Repository:** [ELPAN – GitHub](https://github.com/CMSC-23/project-elpan)

## Getting Started

To run this project locally, follow these steps.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm
- [Git](https://git-scm.com/)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR-GITHUB-USERNAME/personal-portfolio.git
   ```

2. Navigate to the project directory:

   ```bash
   cd personal-portfolio
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal, usually:

   ```text
   http://localhost:5173/
   ```

## Build for Production

To create an optimized production build, run:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Deployment

This portfolio is configured for deployment using **GitHub Pages** through GitHub Actions.

Every push to the `main` branch triggers the deployment workflow, which builds the React application and publishes the generated files.

Once deployed, the website can be accessed at:

```text
https://YOUR-GITHUB-USERNAME.github.io/personal-portfolio/
```

## Project Structure

```text
personal-portfolio/
│
├── public/
│   └── profile.webp
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Declaration of AI Use

AI tools, including ChatGPT, were used as assistance during the planning and development of this portfolio, particularly for brainstorming, content refinement, and coding guidance. The suggestions and generated outputs were reviewed and adapted by the author. The author takes responsibility for the final content, design, and implementation of this website.

---

**Developed by Benedict R. Borja**  
BS Computer Science  
University of the Philippines Los Baños