# News Portal with Puppeteer & Lighthouse Performance Auditing

## Project Overview

This project is a multi-page News Portal developed using HTML, CSS, JavaScript, Node.js, and Express.js. It allows users to browse news articles, search articles, and view detailed article pages. The project also includes automated performance auditing using Puppeteer and Lighthouse to evaluate performance, accessibility, and Core Web Vitals.

## Features

- Articles Listing Page
- Article Detail Page
- Search Functionality
- Lazy Loaded Images
- Dynamic Routing
- Performance Testing with Puppeteer
- Lighthouse Performance Reports
- Responsive User Interface

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Node.js
- Express.js
- Puppeteer
- Lighthouse

## Project Structure

```
news-portal/
│
├── public/
│   ├── index.html
│   ├── articles.html
│   ├── article.html
│   ├── search.html
│   ├── css/
│   ├── js/
│   └── images/
│
├── tests/
│   └── performance/
│       ├── lighthouse-articles.test.js
│       └── lighthouse-detail.test.js
│
├── performance-reports/
│   ├── articles-lighthouse.json
│   └── article-detail-lighthouse.json
│
├── server.js
├── package.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd news-portal
```

Install all dependencies:

```bash
npm install
```

## Run the Project

Start the application:

```bash
npm start
```

The application will be available at:

```
http://localhost:3000
```

*(If your `server.js` uses a different port, replace `3000` with that port.)*

## Run Performance Tests

Execute the performance test suite:

```bash
npm run test:performance
```

The generated Lighthouse reports will be saved in:

```
performance-reports/
```

## Performance Targets

- Lighthouse Performance Score ≥ 85
- Lighthouse Accessibility Score ≥ 90
- First Contentful Paint (FCP) ≤ 2.0s
- Largest Contentful Paint (LCP) ≤ 2.5s
- Cumulative Layout Shift (CLS) ≤ 0.1
- Total Blocking Time (TBT) ≤ 300ms

## Project Highlights

- Client-side search functionality
- Dynamic article pages
- Optimized image loading using lazy loading
- Automated browser testing with Puppeteer
- Lighthouse performance auditing
- Performance report generation in JSON format

## Author

**Lakshmi Anusha Meegada**