# Project Description — ADA University Website Clone

## Overview

This project is a functional clone of the official ADA University website (https://www.ada.edu.az/en), developed as the final project for the Frontend Development course.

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
- Schools / Faculties
- Programs (Bachelor and Master)
- News
- Events
- Admissions

### Additional Features

- Search functionality (e.g., for programs or news)
- Dark/Light mode with persistence using localStorage
- Optional: Pagination for news or events
- Optional: Admin panel for editing JSON data

### Bonus (Optional)

- Automated data scraping using Axios and Cheerio
- Improved and modernized UI/UX

## Technologies Used

### Frontend

- React (Vite)
- React Router
- Axios
- Custom CSS

### Backend

- JSON-Server
- db.json for mock API data

### Scraping (Optional)

- Axios
- Cheerio

### Development Tools

- Git and GitHub
- ESLint
- Vite Development Server

## Current Status

- Vite project initialized
- Folder structure created (components, pages, hooks, services, styles)
- Basic components added (Navbar, Footer)
- JSON-Server and db.json added to root
- Scraper directory prepared with scrape.js
- All core dependencies installed and configured
