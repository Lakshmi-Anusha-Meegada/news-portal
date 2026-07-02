// public/articles.js
const articles = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  title: `Exciting News Story Number ${i + 1}`,
  author: "Reporter Alex",
  date: "2026-07-02",
  excerpt: `This is a short summary of article ${i + 1} telling you what happened...`,
  // A lightweight placeholder image to keep things lightning fast!
  image: `https://picsum.photos/id/${(i + 1) * 3}/400/250`,
  content: `This is the full body of article ${i + 1}. ` + "Word ".repeat(500) // Generates 500+ words!
}));

// Attach it to the window object so our website can see it globally
window.mockArticles = articles;