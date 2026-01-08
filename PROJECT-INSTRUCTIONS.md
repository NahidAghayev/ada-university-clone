Jno# Project Description — ADA University Website Clone

## Overview

This project is a functional clone of the official ADA University website (https://www.ada.edu.az/en), developed as the final project for the Web & Mobile 1 course.

The objective is to recreate major sections of the ADA website using React for the frontend and JSON-Server as a mock backend. All displayed content, including programs, schools, news, events, and admissions, will be fetched through API calls instead of being hardcoded. Custom CSS is used for styling, without relying on CSS frameworks. A scraping script using Axios and Cheerio may optionally be implemented to automate data collection.

## Project Goals

### Core

- Recreate the structure and main pages of the ADA University website.
- Use JSON-Server to provide a mock REST API.
- Implement multi-page navigation using React Router.
- Ensure responsive design for desktop and mobile devices.
- Fetch all page data from the backend dynamically.
- Provide loading and error states for all API requests.

### Functional Pages to Implement

- Home
- About
  - ADA University
  - Italy–Azerbaijan University
- Schools
- Programs (Bachelor and Master)
- News
- Events

### Additional Features

- Search functionality (e.g., for programs or news)
- Dark/Light mode with persistence using localStorage
- Pagination for news or events
- Admin panel for editing JSON data
- Automated data scraping using Axios and Cheerio
- Improved and modernized UI/UX

## Technologies Used

### Frontend

- React (Vite)
- React Router
- Axios
- Custom CSS
- Swiper

### Backend

- JSON-Server
- db.json for mock API data

### Scraping

- Axios
- Cheerio

### Development Tools

- Git and GitHub
- ESLint
- Vite Development Server

## Running the Frontend and JSON-Server

### 1\. Install Dependencies

Make sure you have **Node.js** installed on your system. Open a terminal in the root directory of the project and run `npm install`.This will install all the necessary dependencies for both the frontend and the backend.

### 2\. Start JSON-Server (Mock Backend)

Run `npm run server` to start the mock backend.JSON-Server will serve data from the db.json file at http://localhost:3001.It automatically watches for changes in the JSON file, so any updates are reflected immediately.

### 3\. Start the Frontend (React)

Open a separate terminal and run `npm run dev` to start the React frontend using Vite.The frontend will be available at http://localhost:5173. All pages on the website fetch their data dynamically from JSON-Server.

### 4\. Access the Website

Open your browser and navigate to http://localhost:5173. You can browse all the pages, including Home, About, News, Events, Programs, Schools, and Admissions. All content is dynamically loaded from the backend.

### 5\. Optional Commands

- To build the project for production, run `npm run build`.
- To preview the production build locally, run `npm run preview`.
- To run the scraper scripts and update the JSON data, run `npm run scrape`.

### 6\. Notes

- Ensure both JSON-Server and the frontend are running simultaneously so the frontend can fetch data correctly.
- If you change the backend port, update the API URLs in the frontend accordingly.

### API Endpoints (json-server)

The mock backend is served by `json-server` at `http://localhost:3001`. The endpoints directly correspond to the top-level keys in `db.json`.

**Base URL:** `http://localhost:3001`

**Endpoints:**

**GET /home**: Retrieves comprehensive data for the homepage, including video links, swiper items, informational tabs, campus details, key statistics, alumni section, and ADA4ALL initiatives.

- **GET /aboutAdaUniversity**: Fetches detailed information about ADA University, such as introductory video, historical overview ("Our Story"), mission and vision statements, core values, a list of schools, student demographics, and brand assets.
- **GET /aboutItalyAzerbaijanUniversity**: Provides content specific to the Italy-Azerbaijan University, including a hero image, "About Us" sections, details on campuses and schools, partner universities, and lists of available degrees and certificate programs.
- **GET /news**: Retrieves an array of all news articles.
  - **GET /news/:id**: Retrieves a single news article based on its unique `id`.
  - **POST /news**: Creates a new news article.
  - **PUT /news/:id**: Updates an existing news article.
  - **DELETE /news/:id**: Deletes a news article.
- **GET /events**: Retrieves an array of all events.
  - **GET /events/:id**: Retrieves a single event based on its unique `id`.
  - **POST /events**: Creates a new event.
  - **PUT /events/:id**: Updates an existing event.
  - **DELETE /events/:id**: Deletes an event.
- **GET /schoolsSB**: Provides data for the School of Business, detailing programs, faculty, and other relevant information.
- **GET /schoolsSITE**: Provides data for the School of IT and Engineering, detailing programs, faculty, and other relevant information.
- **GET /undergraduate**: Retrieves information about all undergraduate programs offered.
- **GET /graduate**: Retrieves information about all graduate programs offered.
- **GET /news_search**: Used for searching news articles, typically with query parameters (e.g., `?q=keyword`).
- **GET /events_search**: Used for searching events, typically with query parameters (e.g., `?q=keyword`).

All endpoints support standard RESTful operations (GET, POST, PUT, DELETE) where applicable, especially for `news` and `events`. Query parameters can be used for filtering, sorting, and pagination (e.g., `?_sort=date&_order=desc&_limit=10&_page=1`).

## Video Link

https://youtu.be/E7A47hqjbdA

## Screenshots

![theme-change-button](./public/screenshots/theme-change-button.png)![theme-change-code](./public/screenshots/theme-change-code.png)

![swiper-section](./public/screenshots/swiper-section.png) ![swiper-section-code](./public/screenshots/swiper-section-code.png)

![pagination-buttons](./public/screenshots/pagination-buttons.png) ![pagination-code](./public/screenshots/pagination-code.png)

![admin-panel](./public/screenshots/admin-panel.png) ![api-service-code](./public/screenshots/api-service-code.png)
![auth-service-code](./public/screenshots/auth-service-code.png) ![auth-context-code](./public/screenshots/auth-context-code.png)

![responsive-navbar](./public/screenshots/responsive-navbar.png)
