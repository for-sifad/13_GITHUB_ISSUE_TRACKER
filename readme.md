# 🐙 GitHub Issues Tracker

A simple and responsive GitHub Issues Tracker built with HTML, Tailwind CSS, DaisyUI, and Vanilla JavaScript. Manage and explore project issues with status filtering, real-time search, and detailed issue views.

## 🌐 Live Demo

**[View Live Website](https://for-sifad.github.io/13_GITHUB_ISSUE_TRACKER/)**

## 📸 Preview

<!-- Add your project screenshot here -->
<!-- ![GitHub Issues Tracker Preview](./assets/project-preview.png) -->

## ✨ Features

- **Login System:** Simple demo login authentication.
- **View All Issues:** Display all available issues from the API.
- **Filter Issues:** Filter issues by All, Open, and Closed status.
- **Search Issues:** Search issues dynamically using the search API.
- **Issue Details:** View detailed information about an issue in a modal.
- **Priority Indicators:** Different colors for High, Medium, and Low priorities.
- **Issue Labels:** Display issue labels dynamically.
- **Loading Spinner:** Show loading animation while fetching data.
- **Responsive Design:** Responsive layout for different screen sizes.

## 🔑 Demo Credentials

| Field | Credentials |
|---|---|
| Username | `admin` |
| Password | `admin123` |

## 🛠️ Technologies Used

- HTML5
- Tailwind CSS v4
- DaisyUI v5
- Vanilla JavaScript (ES6+)
- Fetch API
- Font Awesome
- Google Fonts (Geist)

## 🔗 API Integration

This project uses the PH Lab Issue Tracker API to retrieve issue information.

**Base API:**
```text
https://phi-lab-server.vercel.app/api/v1/lab/issues
```

**API Endpoints:**

| Endpoint | Purpose |
|---|---|
| `/lab/issues` | Retrieve all issues |
| `/lab/issue/{id}` | Retrieve a specific issue |
| `/lab/issues/search?q={query}` | Search issues |

## 📂 Project Structure

```text
13_GITHUB_ISSUE_TRACKER/
│
├── assets/
│   ├── favicon.png
│   ├── github-logo.png
│   └── Open-Status.png
│
├── js/
│   └── script.js
│
├── index.html
├── issues.html
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone https://github.com/for-sifad/13_GITHUB_ISSUE_TRACKER.git
```

**2. Navigate to the project directory**

```bash
cd 13_GITHUB_ISSUE_TRACKER
```

**3. Run the project**

Open `index.html` in your browser or use the VS Code Live Server extension.

## 👨‍💻 Author

**Sifad**

- GitHub: [@for-sifad](https://github.com/for-sifad)

---

⭐ If you find this project useful, consider giving it a star!