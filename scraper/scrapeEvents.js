import axios from "axios";
import { load } from "cheerio";

const BASE_URL = "https://www.ada.edu.az";

function fixUrl(url) {
    if (!url) return "";
    if (url.startsWith("/media") || url.startsWith("/file_upload") || url.startsWith("/assets") || url.startsWith("/en")) {
        return `${BASE_URL}${url}`;
    }
    return url;
}

async function scrapeEventDetail(link) {
    try {
        console.log("Scraping event detail:", link);
        const { data: html } = await axios.get(link);
        const $ = load(html);

        const paragraphs = $(".body-content p")
            .map((i, el) => $(el).text().trim())
            .get();

        const category = $(".event-info .cat a").text().trim() || null;
        const date = $(".event-info .datetime .fa-calendar").parent().text().trim() || null;
        const time = $(".event-info .datetime .fa-clock").parent().text().trim() || null;
        const openTo = $(".type-event span").text().trim() || null;

        return { text: paragraphs, info: { category, date, time, openTo } };
    } catch (error) {
        console.error(`Error scraping event detail for ${link}:`, error);
        return { text: [], info: { category: null, date: null, time: null, openTo: null } };
    }
}


export async function scrapeEvents() {
    try {
        console.log("Scraping Events pages...");
        const firstPage = await axios.get(`${BASE_URL}/en/events?page=1`);
        const $ = load(firstPage.data);

        const pageLinks = $(".pagenation a[href*='?page=']")
            .map((i, el) => {
                const match = $(el).attr("href")?.match(/page=(\d+)/);
                return match ? parseInt(match[1], 10) : null;
            })
            .get()
            .filter(Number.isFinite);

        const totalPages = pageLinks.length > 0 ? Math.max(...pageLinks) : 1;
        const eventItems = [];

        for (let page = 1; page <= totalPages; page++) {
            console.log(`Scraping Events page ${page}/${totalPages}...`);
            const { data: html } = await axios.get(`${BASE_URL}/en/events?page=${page}`);
            const $page = load(html);

            const anchors = $page(".col-xl-6.grid-item-style-1 a.grid-url").toArray();

            for (let anchorEl of anchors) {
                const anchor = $page(anchorEl);
                const link = fixUrl(anchor.attr("href"));
                const title = anchor.find(".grid-title").text().trim();
                const image = anchor.find(".image img").attr("src");

                // Scrape the detail section
                const detail = await scrapeEventDetail(link);

                // Generate a unique id
                const id = link.split("/en/events/")[1] || title.toLowerCase().replace(/\s+/g, "-");

                eventItems.push({
                    id,
                    title,
                    link,
                    image: image ? fixUrl(image) : null,
                    detail
                });
            }
        }

        return eventItems;

    } catch (error) {
        console.error("Error scraping Events:", error);
        return [];
    }
}
