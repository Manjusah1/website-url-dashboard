## Website URL Analysis & Content Quality Dashboard

A simple web-based dashboard built using **HTML, CSS, and JavaScript** to analyze and classify website URLs based on predefined quality and relevance rules.

The project demonstrates the use of **Regular Expressions (Regex)** for URL categorization and basic web content quality analysis.

### Features

- Analyze multiple URLs at once
- Classify URLs using Regex-based rules
- Detect:
  - Product Pages
  - Login Pages
  - Parameterized URLs
  - Tag Pages
  - General Content Pages
- Display classification results in a tabular format
- Responsive UI built with HTML and CSS
- Easily extendable with additional URL quality rules

### Screenshot

![Website URL Analysis Dashboard](assets/website-url.png)

### Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Regular Expressions (Regex)

### Project Structure

```text
url-quality-dashboard/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── analyzer.js
│   └── regexRules.js
└── README.md
```

### Classification Rules

| Category | Example Pattern |
|-----------|----------------|
| Product Page | `/product/` |
| Login Page | `login`, `signin`, `auth` |
| Parameterized URL | `?key=value` |
| Tag Page | `/tag/` |
| Content Page | Default category |

### How to Run

#### Option 1: Open Directly

Open `index.html` in any modern browser.

#### Option 2: Python HTTP Server

```bash
cd url-quality-dashboard
python3 -m http.server 8000
```

Open:

```text
http://localhost:8000
```

### Example Input

```text
https://site.com/product/iphone15
https://site.com/login
https://site.com/blog?page=3
https://site.com/tag/javascript
https://site.com/article/how-to-learn-css
```

### Example Output

| URL | Category |
|------|----------|
| /product/iphone15 | Product Page |
| /login | Login Page |
| /blog?page=3 | Parameterized URL |
| /tag/javascript | Tag Page |
| /article/how-to-learn-css | Content Page |

### Future Improvements

- URL validation
- Duplicate URL detection
- CSV export
- Dashboard statistics
- Charts and visualizations
- Additional SEO and content-quality rules