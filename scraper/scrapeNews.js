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

export async function scrapeNews() {
    try {
        console.log("Scraping News pages...");
        const firstPage = await axios.get(`${BASE_URL}/en/news?page=1`);
        const $ = load(firstPage.data);

        // Determine total pages dynamically
        const pageLinks = $(".pagenation a[href*='?page=']")
            .map((i, el) => {
                const match = $(el).attr("href").match(/page=(\d+)/);
                return match ? parseInt(match[1], 10) : null;
            })
            .get();
        const totalPages = Math.max(...pageLinks);

        const newsItems = [];
        let currentId = 1;

        for (let page = 1; page <= totalPages; page++) {
            console.log(`Scraping News page ${page}/${totalPages}...`);
            const { data: html } = await axios.get(`${BASE_URL}/en/news?page=${page}`);
            const $page = load(html);

            $page(".col-lg-6.grid-item-style-1").each((i, el) => {
                const anchor = $page(el).find("a.grid-url");
                const link = anchor.attr("href");
                const title = anchor.find(".grid-title").text().trim();
                const category = anchor.find(".date-and-time .date").text().replace(/^\s*|\s*$/g, "").replace(/\s*\n\s*/g, " ");
                const image = anchor.find(".image img").attr("src");

                newsItems.push({
                    id: currentId++,
                    title,
                    category,
                    link: fixUrl(link),
                    image: image ? fixUrl(image) : null
                });
            });
        }

        return newsItems;
    } catch (error) {
        console.error("Error scraping News:", error);
        return [];
    }
}
