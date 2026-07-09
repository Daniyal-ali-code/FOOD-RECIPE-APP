# 🍲 Food Recipe App

A responsive, multi-page food recipe website built from scratch using **HTML, CSS, and vanilla JavaScript**. This was our first-semester web development project, showcasing traditional South Asian dishes alongside popular fast-food recipes.

## 👥 Team

- Rafay
- Daniyal
- Muiz

## 🌐 Live Preview

> Open `index.html` in your browser to run the project locally — no build tools or server required.

## ✨ Features

- 🍛 **9 detailed recipe pages** (Chicken Biryani, Chicken Korma, Chicken Karahi, Nihari, Haleem, Chapli Kabab, Cheese Burger, French Fries, Fried Chicken) — each with:
  - Prep time, cook time, and servings
  - Step-by-step instructions
  - Ingredient lists grouped by sub-recipe
  - Required tools/equipment
  - Embedded YouTube tutorial video
- 🏷️ **Tag/category system** — browse recipes by Chicken, Beef, or Fast Food
- 🌙 **Dark mode toggle** with saved preference (localStorage)
- ➕ **Add your own recipe** — submit a custom recipe via a form; it's saved and rendered dynamically
- 📩 **Contact form** with client-side validation (required fields + email format check)
- 📱 **Responsive design** with a mobile-friendly hamburger navigation menu

## 🛠️ Tech Stack

- **HTML5** — semantic markup, one page per view
- **CSS3** — custom design system using CSS variables (colors, fonts, spacing, shadows), plus a full dark-mode theme
- **JavaScript (Vanilla)** — DOM manipulation, form handling, and `localStorage` for data persistence
- **Font Awesome** — icons
- **Google Fonts** — Roboto & Nunito

No frameworks, libraries, or backend — pure front-end fundamentals.

## 📁 Project Structure

```
├── index.html                     # Home page
├── about.html                     # About page
├── contact.html                   # Contact form page
├── recipies.html                  # All recipes listing
├── tags.html                      # Tag/category index
├── tag-template-chicken.html      # Chicken recipes
├── tag-template-beef.html         # Beef recipes
├── tag-template-fast-food.html    # Fast food recipes
├── chicken-biryani.html           # Recipe detail pages...
├── chicken-korma.html
├── chicken-karahi.html
├── nihari.html
├── haleem.html
├── chapli-kabab.html
├── cheese-burger.html
├── french-fries.html
├── fried-chicken.html
├── css/
│   └── main.css                   # All styling
├── js/
│   └── app.js                     # All interactivity
└── assets/
    ├── logo.png, favicon.ico
    ├── main.jpeg, about.jpeg
    └── recipes/                   # Recipe images
```

## 🚀 Getting Started

1. Clone the repository
   ```bash
   git clone https://github.com/Daniyal-ali-code/FOOD-RECIPE-APP.git
   ```
2. Navigate into the project folder
   ```bash
   cd FOOD-RECIPE-APP
   ```
3. Open `index.html` in your browser (or use a tool like VS Code's Live Server extension)

## 📖 How It Works

- **Recipe data** is written directly into each HTML page (no database).
- **Custom recipes** added through the "Add a Recipe" form and **contact form submissions** are stored in the browser's `localStorage`, so they persist between visits on the same device/browser.
- **Dark mode** preference is also saved in `localStorage` and automatically applied on return visits.

## 🙌 Acknowledgements

Built as a first-semester web development course project to practice core front-end skills: layout, styling, responsive design, and JavaScript-driven interactivity.
