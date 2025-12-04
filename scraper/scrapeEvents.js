import axios from "axios";
import { load } from "cheerio";

const BASE_URL = "https://www.ada.edu.az";

function fixUrl(url) {
    if (!url) return "";
    if (url.startsWith("/media") || url.startsWith("/file_upload") || url.startsWith("/assets")) {
        return `${BASE_URL}${url}`;
    }
    return url;
}

export async function scrapeEvents() {
    try {
        console.log("Scraping Events pages...");

        const firstPage = await axios.get(`${BASE_URL}/en/events?page=1`);
        const $ = load(firstPage.data);

        const pageLinks = $(".pagenation a[href*='?page=']")
            .map((i, el) => {
                const match = $(el).attr("href").match(/page=(\d+)/);
                return match ? parseInt(match[1], 10) : null;
            })
            .get();

        const totalPages = pageLinks.length ? Math.max(...pageLinks) : 1;
        const eventItems = [];
        let currentId = 1;

        for (let page = 1; page <= totalPages; page++) {
            console.log(`Scraping Events page ${page}/${totalPages}...`);
            const { data: html } = await axios.get(`${BASE_URL}/en/events?page=${page}`);
            const $page = load(html);

            $page(".col-xl-6.grid-item-style-1").each((i, el) => {
                const anchor = $page(el).find("a.grid-url");
                const link = anchor.attr("href");
                const title = anchor.find(".grid-title").text().trim();

                // Date and time
                const date = anchor.find(".date-and-time .date").text().trim();
                const time = anchor.find(".date-and-time .time").text().trim();

                const image = anchor.find(".image img").attr("src");

                eventItems.push({
                    id: currentId++,
                    title,
                    date,
                    time,
                    link: fixUrl(link),
                    image: image ? fixUrl(image) : null
                });
            });
        }

        return eventItems;
    } catch (error) {
        console.error("Error scraping Events:", error);
        return [];
    }
}
