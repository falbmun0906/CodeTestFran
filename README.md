# 🧪 Junior React/Next.js Coding Test

## 📋 Project Description

Create a **single-page web dashboard** using **Next.js** and **React**. The page should display a grid of components, each rendering different types of content. At the top of the page, include a **news carousel** that displays RSS feed headlines.

---

## 🛠️ Tech Requirements

- Framework: [Next.js](https://nextjs.org/)
- Language: TypeScript
- Styling: Tailwind CSS, CSS Modules, or plain CSS
- Carousel: Use a package like `keen-slider`, or build a simple custom one
- RSS Parsing: Use `rss-parser` or a similar approach to parse RSS XML
- Layout: Use CSS Grid or Flexbox for responsive layout

---

## 🧩 Page Layout & Components

### 📰 Top Section: RSS News Carousel

- Fetch headlines from a public RSS feed  
  Example: [NPR Tech RSS](https://feeds.npr.org/1019/rss.xml)
- Display 3–5 latest headlines in a horizontally scrolling carousel

---

### 🧱 Main Grid (Below the Carousel)

Create a responsive grid with the following components:

#### Grid Layout
The grid can be customized 2x2, 3x3, or 4x4 based on user preference and data availability needs.
as an example, a 2x2 grid layout is suggested. but the user can adjust it as needed even if there is no data available. The empty grid cells should be displayed as placeholders.

#### Components Overview

##### 1. **Iframe Component**
- Embed an external site (e.g., https://openai.com)
- Should occupy one grid cell

##### 2. **API Component**
- Fetch data from a public API (e.g., https://jsonplaceholder.typicode.com/posts)
- Display the first 5 posts with title and body
- Include a “Refresh” button to re-fetch data

##### 3. **Custom Widget**
- Create a small interactive component of your choice  
  Examples: joke generator, to-do list, form, mini-chart, etc.

##### 4. *(Optional)* Extra Component
- Add any additional UI component or data source of your choice

---

## ✅ Functional Requirements

- Show loading and error states where appropriate
- Keep the design simple, clean, and user-friendly

---

## 🚀 Deliverables

- Public GitHub repository with:
  - Clear code structure
  - Instructions to run the project (`README.md`)
  - Description of each component and its functionality

---

Good luck! 🚀
