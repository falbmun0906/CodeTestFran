# 🧪 Junior React/Next.js Coding Test

# Index

[Project Description](#-project-description)  

[Project implementation](#project-implementation)

[Instructions to Run the Project](#instructions-to-run-the-project)  

[Design & Responsiveness](#design--responsiveness)  

[Components Description](#components-description)

[Final Thoughts](#final-thoughts)

---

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

---

# Project Implementation

This project consists of implementing a single-page web dashboard using Next.js and React, strictly following the functional and technical requirements of the given exercise.  
I developed a simple yet elegant interface, featuring a clean visual design based on Tailwind CSS that ensures a modern and accessible user experience. The aesthetics focus on soft colors and minimalist elements to facilitate readability and navigation.  

Regarding adaptability, I implemented a responsive system prioritizing usability and accessibility. For example, in the Weather widget, some information is hidden on small screens to avoid interface clutter. Also, the grid organizing the widgets is user-configurable between 2x2 and 4x4 cells, but this configuration is dynamically conditioned by the real screen size. This prevents options that don’t fit the available space, ensuring a functional and comfortable layout at all times.  

As a quality-of-life improvement, several widgets — such as the iframe showing the OpenAI website — include a partial fullscreen mode that facilitates interaction and reading without distractions.  

Overall, the project integrates multiple data sources — RSS feeds, public APIs, embedded external content — with custom interactive components, delivering a robust, adaptable solution aimed at providing the best possible user experience while fulfilling the technical test objectives.

---

## Instructions to Run the Project

To run this project locally, follow these steps:

1. **Clone the repository:**

```bash
git clone https://github.com/Olcina/CodeTestFran.git  
cd CodeTestFran
```

2. **Install dependencies:**

```bash
npm install  
o  
yarn install
```

3. **Set up environment variables:**

Create a `.env.local` file in the root directory and add your OpenWeatherMap API key:

```env
NEXT_PUBLIC_OPENWEATHER_API_KEY=your_api_key_here
```

4. **Run the development server:**

```bash 
npm run dev  
or  
yarn dev
```

5. **Open the app in your browser:**

Navigate to [http://localhost:3000](http://localhost:3000)

---

## Design & Responsiveness

The dashboard features a clean, minimalistic, and consistent visual style designed with Tailwind CSS. Special care has been taken to ensure a smooth user experience across all devices and screen sizes.

---

## Key Design Principles

- **Original and recognizable aesthetic:** A simple but distinctive visual identity using soft colors and signature blue sidebars (`before:bg-blue-300`) on section headers.
- **Accessible color palette:** All text and interface elements maintain good contrast, ensuring readability and compliance with accessibility guidelines.
- **Consistent spacing and hierarchy:** Each widget uses uniform padding, rounded corners, and subtle shadows to preserve visual balance and clarity.
- **Smooth animations:** Transitions (e.g. fullscreen mode toggles) use subtle Tailwind CSS animation classes to create a fluid, pleasant feel without being distracting.

---

## Responsiveness & Mobile UX

![Responsive Layout iPhone](./assets/iphone.gif)


- **Fully responsive layout:** The grid layout adapts dynamically to screen width. Users can configure the number of columns, but options are limited to what the screen can support.
- **Auto-adjustment of layout:** If a previously selected grid size is no longer viable (e.g., due to screen resizing), the layout automatically adjusts to a valid option.

![Dynamic Grid Columns](./assets/columns.gif)

- **Tested on mobile devices:** The layout and interactivity have been verified on small screens to ensure touch-friendly buttons, scrollable widgets, and no overflow issues.
- **Mobile-first design decisions:** Certain elements, like the right-hand side of the Weather Widget, are hidden on small screens to avoid clutter and maintain usability.

## Quality of Life Features

![Fullscreen Mode](./assets/fullscreen.gif)


- **Hamburger menu for grid control (in smaller viewports):** Ensures interface options remain accessible without overwhelming the layout.
- **Fullscreen mode on selected widgets:** Improves readability and interaction by allowing components like the iframe or API viewer to expand in-place with a blurred overlay.
- **Placeholder fallback system:** When the number of widgets doesn’t fill the selected grid size, placeholders are shown to maintain a visually balanced layout.

Overall, the project offers a genuine and elegant design that adapts fluidly to user preferences while preserving structure, clarity, and accessibility at every screen size.

---

# Components Description

## NewsCarousel

![News Carousel](./assets/carousel.gif)


This component presents the latest technology news headlines in a horizontally scrollable carousel. It fetches data from the NPR Tech RSS feed and displays each news item with image, title, date, and a short summary, ensuring a dynamic and engaging overview of current tech topics.

- Displays a horizontal carousel of tech news from NPR Tech RSS feed.  
- Uses `keen-slider` for a responsive snapping carousel.  
- Shows between 1 and 3.5 news items visible depending on screen width.  
- Each news item includes image (with fallback), section or author, title, date, and brief description.  
- Navigation buttons scroll left and right.  
- Clean and accessible design with external link support.  
- Controls slide size and spacing to maintain readability on mobile and desktop.

---

## DashboardGrid and Grid Size Selector

The DashboardGrid component manages the layout of the widgets in a flexible grid. It adapts to user-selected grid sizes while respecting the available screen space. The size selector ensures the grid remains usable and visually balanced by limiting options based on screen width, thus combining user customization with automatic responsiveness.

`DashboardGrid` renders a dynamic grid of widgets based on the received `gridSize` prop, defining a square grid (e.g., 2x2, 3x3, 4x4). Placeholders fill empty cells if components are fewer than cells. For gridSize 1, components are shown vertically.  
- The grid size selector allows the user to pick the number of columns. However, options are limited based on window width to prevent broken or cramped layouts:  
  - Below 770px: only 1 column  
  - 770-1036px: up to 2 columns  
  - 1036-1340px: up to 3 columns  
  - Above 1340px: up to 4 columns  
- The user can only select valid options for their screen. If the selected size becomes invalid after resizing, it auto-adjusts to the max available option. The dropdown hides if only one option is available.  
- This ensures the dashboard is always legible, adaptable, and easy to use, blending user control with automatic responsiveness.

---

## IframeWidget

This widget embeds the OpenAI website inside an iframe, allowing users to browse the content within the dashboard. It includes a toggle for a partial fullscreen mode, improving usability by expanding the iframe while maintaining context in the dashboard.

Displays an iframe with the OpenAI website and a button to toggle partial fullscreen mode:  
  - The iframe has a fixed size inside the widget.  
  - In fullscreen, the widget centers and expands to 2/3 width and 80% height of the viewport.  
  - A semi-transparent blurred background overlay highlights the expanded widget.  
  - The fullscreen toggle button is in the top-right corner using an SVG icon.  
  - Smooth transitions animate between states.  
  - The iframe content adapts to container size with rounded corners.

---

## ApiWidget

<p align="center">
  <img src="./assets/api.gif" alt="API Data Fetching" />
</p>


The ApiWidget fetches data from a public API to display recent posts. It manages loading and error states, allows data refresh, and supports a partial fullscreen mode for better readability and interaction.

Consumes a public API to show the first 5 posts with title and body:  
  - Fetches data from https://jsonplaceholder.typicode.com/posts?_limit=5 on mount.  
  - Shows loading and error states.  
  - Allows refreshing data with a "Reload" button.  
  - Includes a partial fullscreen mode (2/3 width, 80% height) with blurred background and close button.  
  - In normal mode, fixed height with internal scroll for the post list.  
  - Clean design with borders, shadows, and comfortable spacing for reading.  
  - Content scales proportionally in fullscreen to maintain legibility.

---

## QuizWidget

<p align="center">
  <img src="./assets/quizz.gif" alt="Interactive Quiz" />
</p>


This interactive widget collects user feedback on various UI aspects through a rating questionnaire. It ensures all items are rated before submission, then collects optional comments, concluding with a thank-you message to the user.

Interactive questionnaire to rate UI aspects:  
  - Lists aspects (visual design, content organization, navigation ease, text clarity, interactivity) to rate 1-5 via radio inputs.  
  - Validation forces rating all before submitting.  
  - After submission, shows textarea for additional comments and a button to finish the survey.  
  - Shows a thank-you message after completion.  
  - Manages internal states (ratings, submitted, feedback, finished) to control flow.  
  - Clean design with table for ratings and textarea for feedback.  
  - Internal scrolling for usability in limited space (height fixed).  
  - Simple but effective for gathering quantitative and qualitative feedback.

---

## WeatherWidget

<p align="center">
  <img src="./assets/weather.gif" alt="Weather Widget" />
</p>


The WeatherWidget shows current weather information for a searched city using the OpenWeatherMap API. It provides a clean, responsive interface with detailed weather data, adapting its layout according to screen size for optimal presentation.

Shows current weather for a city by querying OpenWeatherMap API:  
  - Manages local state for current city, search term, weather data, loading, and error.  
  - Fetches asynchronously on mount and when city changes using environment API key.  
  - Allows searching any city via input and button or Enter key.  
  - Shows loading and error messages.  
  - Divided layout with two columns:  
    - Left: city name, current temperature, weather description, and icon  
    - Right (visible only on medium+ screens): max/min temps, feels like, humidity  
  - Internal scroll to fit widget space.  
  - Uses `next/image` for optimized weather icons.  
  - Clean, responsive, and functional UI for dynamic weather info.

---

## Final Thoughts

This project has been a valuable opportunity to apply key skills in React, Next.js, and responsive UI design within a realistic, hands-on context. Beyond meeting the technical requirements, I focused on delivering a polished user experience through thoughtful design, accessibility, and small quality-of-life enhancements like fullscreen modes and adaptive layouts.

The exercise also reinforced the importance of balancing freedom and constraints in UI—empowering the user with options, while ensuring the interface remains robust and usable across devices. Overall, it was a rewarding challenge and a chance to demonstrate both my frontend knowledge and my care for user-centered development.
