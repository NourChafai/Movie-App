# 🎬 CineHub – Movie & Series App

CineHub is a modern Angular application that lets users explore **movies and TV series**, search across both, and manage a personal **wishlist**.  
The app is powered by the **TMDB API** and built with a clean, responsive UI.

---

## ✨ Features

- 🔍 Search movies **and** TV series together
- 🎬 Browse trending movies
- 📺 Browse TV series
- 🗂️ Browse by categories
- ❤️ Add / remove movies & series from wishlist
- 💾 Wishlist persisted with `localStorage`
- ⚡ Fast, responsive UI
- 🖼️ Graceful handling of missing posters or titles
- 🖼️ Clickable logo takes to home screen

---

## 🛠️ Tech Stack

- **Angular** (standalone components)
- **TypeScript**
- **RxJS**
- **TMDB API**
- **FontAwesome**
- **CSS (custom styling)**

---

## 📁 Project Structure

src/
├── app/
│ ├── components/
│ │ ├── movie-card
│ │ ├── series-card
│ │ ├── wishlist
│ │ ├── head-bar
│ │ └── search-bar
│ ├── services/
│ │ └── movie-service.ts
│ ├── interfaces/
│ │ └── movie.ts
│ └── app.routes.ts
└── environments/
