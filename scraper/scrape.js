import fs from "fs";
import { scrapeHome } from "./scrapeHome.js";

async function main() {
    try {
        const homeData = await scrapeHome();

        // Read existing db.json
        const dbPath = "db.json";
        const db = fs.existsSync(dbPath) ? JSON.parse(fs.readFileSync(dbPath)) : {};

        // Update home page data
        db.home = homeData;

        // Write back to db.json
        fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
        console.log("Scraping complete. db.json updated.");
    } catch (error) {
        console.error("Error during scraping:", error);
    }
}

main();
