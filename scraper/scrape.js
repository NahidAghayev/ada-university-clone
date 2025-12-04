import fs from "fs";
import { scrapeHome } from "./scrapeHome.js";
import { scrapeAboutADA } from "./scrapeAboutADA.js";
import { scrapeAboutIAU } from "./scrapeAboutIAU.js";
import { scrapeNews } from "./scrapeNews.js";
import { scrapeEvents } from "./scrapeEvents.js";

async function main() {
    try {
        // Scrape Home page
        const homeData = await scrapeHome();

        // Scrape About ADA page
        const aboutData = await scrapeAboutADA();

        // Scrape Italy-Azerbaijan University page
        const iauData = await scrapeAboutIAU();

        // Scrape News
        const newsData = await scrapeNews();

        // Scrape Events
        const eventsData = await scrapeEvents();

        // Read existing db.json
        const dbPath = "db.json";
        const db = fs.existsSync(dbPath) ? JSON.parse(fs.readFileSync(dbPath)) : {};

        // Update data
        db.home = homeData;
        db.aboutAdaUniversity = aboutData;
        db.aboutItalyAzerbaijanUniversity = iauData;
        db.news = newsData;
        db.events = eventsData;

        // Write back to db.json
        fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
        console.log("Scraping complete. db.json updated.");
    } catch (error) {
        console.error("Error during scraping:", error);
    }
}

main();
