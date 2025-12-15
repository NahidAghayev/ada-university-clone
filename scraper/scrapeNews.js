import axios from "axios";
import { load } from "cheerio";

const BASE_URL = "https://www.ada.edu.az";

function fixUrl(url) {
    if (!url) return "";
    if (
        url.startsWith("/media") ||
        url.startsWith("/file_upload") ||
        url.startsWith("/assets")
    ) {
        return `${BASE_URL}${url}`;
    }
    return url;
}

// 🔹 NEW: robust body-content extractor
function extractBodyContent($detail) {
    const container = $detail(".body-content");

    if (!container.length) return [];

    let html = container.html();
    if (!html) return [];

    // Normalize block breaks
    html = html
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<\/div>/gi, "\n")
        .replace(/<\/p>/gi, "\n");

    // Strip remaining tags safely
    const text = load(`<div>${html}</div>`)("div").text();

    // Convert to clean paragraph array
    return text
        .split("\n")
        .map(p => p.replace(/\s+/g, " ").trim())
        .filter(p => p.length > 0);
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

        for (let page = 1; page <= totalPages; page++) {
            console.log(`Scraping News page ${page}/${totalPages}...`);
            const { data: html } = await axios.get(
                `${BASE_URL}/en/news?page=${page}`
            );
            const $page = load(html);

            $page(".col-lg-6.grid-item-style-1").each((i, el) => {
                const anchor = $page(el).find("a.grid-url");
                const link = anchor.attr("href");
                const title = anchor.find(".grid-title").text().trim();
                const category = anchor
                    .find(".date-and-time .date")
                    .text()
                    .replace(/\s+/g, " ")
                    .trim();
                const image = anchor.find(".image img").attr("src");

                // Use news slug as ID
                const idMatch = link.match(/\/en\/news\/(.+)$/);
                const id = idMatch
                    ? idMatch[1]
                    : title.toLowerCase().replace(/\s+/g, "-");

                newsItems.push({
                    id,
                    title,
                    category,
                    link: fixUrl(link),
                    image: image ? fixUrl(image) : null
                });
            });
        }

        // Scrape detail pages for each news
        for (let item of newsItems) {
            try {
                console.log("Scraping news detail:", item.link);
                const { data: detailHtml } = await axios.get(item.link);
                const $detail = load(detailHtml);

                // ✅ IMPROVED: robust mixed-content extraction
                item.detail = extractBodyContent($detail);

                // Extract gallery images
                const galleryImages = [];
                $detail(".post-gallery img").each((i, el) => {
                    const src = $detail(el).attr("src");
                    if (src) galleryImages.push(fixUrl(src));
                });
                item.gallery = galleryImages;
            } catch (detailError) {
                console.error(
                    "Error scraping detail page:",
                    item.link,
                    detailError
                );
            }
        }

        return newsItems;
    } catch (error) {
        console.error("Error scraping News:", error);
        return [];
    }
}
