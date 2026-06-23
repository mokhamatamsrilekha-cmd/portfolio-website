# Dockerized Portfolio Website

## Project Overview

A premium Full Stack Developer and DevOps Engineer portfolio website built with HTML5, CSS3, Vanilla JavaScript, Docker, and Nginx. This site is designed as a polished SaaS-style landing page with glassmorphism visuals, theme persistence, animated interactions, responsive layout, and production-ready Docker deployment.

## Features

- Modern glassmorphism UI with professional color palette
- Dark/light theme toggle with local storage persistence
- Smooth scroll navigation and mobile hamburger menu
- Animated typing effect and scroll reveal effects
- Animated progress bars and counters
- Interactive hover states and custom cursor
- Functional contact form with JavaScript validation
- Responsive design for mobile, tablet, and desktop
- Production-ready Docker deployment using `nginx:alpine`

## Installation Steps

1. Clone the repository to your local machine.
2. Open the project folder in your code editor.
3. Build the Docker image and run the container.

## Project Structure

```bash
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── project-01.svg
│   │   ├── project-02.svg
│   │   └── project-03.svg
│   ├── icons/
│   │   ├── github.svg
│   │   ├── linkedin.svg
│   │   └── leetcode.svg
│   └── resume.pdf
├── Dockerfile
├── .dockerignore
└── README.md
```

## Docker Commands

Build the Docker image:

```bash
docker build -t portfolio-website .
```

Run the container and map port 8080 to Nginx port 80:

```bash
docker run -d -p 8080:80 portfolio-website
```

## Expected Output

Open your browser and visit:

```text
http://localhost:8080
```

You should see a premium portfolio website with:

- Hero section with animated typing effect and resume download button
- About, education, skills, projects, experience, certifications, achievements, and contact sections
- Glassmorphism cards, animated skill bars, perfect spacing, and mobile responsiveness
- Smooth navigation, scroll progress bar, back-to-top button, and theme toggling

## Screenshots

![Portfolio Landing Page](assets/images/project-01.svg)

![DevOps Dashboard Concept](assets/images/project-02.svg)

![Cloud Infrastructure Preview](assets/images/project-03.svg)

## Deployment Guide

1. Build the Docker image using the build command.
2. Run the container with port forwarding.
3. Verify the website loads at `http://localhost:8080`.
4. For production, deploy the image to any container runtime or cloud service that supports Docker.

## Resume Bullet Points

- Built a polished Full Stack Developer and DevOps portfolio with modern glassmorphism design and responsive JavaScript interactions.
- Implemented theme persistence, animated typing effects, scroll progress bar, and intersection observer reveal animations.
- Created a production-ready Docker deployment using a multi-stage `nginx:alpine` Dockerfile for static site hosting.
- Designed a structured project layout with accessible HTML, professional typography, form validation, and career-focused content.
