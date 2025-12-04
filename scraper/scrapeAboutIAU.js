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

export async function scrapeAboutIAU() {
    try {
        console.log("Scraping Italy-Azerbaijan University page...");
        const { data: html } = await axios.get(`${BASE_URL}/en/about/Italy-Azerbaijan-university`);
        const $ = load(html);

        // 1️ Hero Image (first section)
        let heroImage = null;
        const heroImgEl = $(".page-heading-content .bg-image").first();
        if (heroImgEl.length) {
            heroImage = {
                image: fixUrl(heroImgEl.attr("src")),
            };
        }

        // 2️ About Us (Our Story equivalent)
        const aboutUsEl = $(".text-content.pt-0.pb-0.mb-5 .container");
        const aboutUsParagraphs = aboutUsEl.find("p").map((i, el) => $(el).text().trim()).get();

        // 3️ Campus & Schools
        const campusSchools = [];
        $(".pt-0 .content-panel").each((i, el) => {
            const title = $(el).find(".title").text().trim();
            const description = $(el).find(".description p").text().trim();
            campusSchools.push({
                title,
                description,
            });
        });

        // 4️ Lists: Partners, Degrees, Certificate Programs, Students
        const lists = [];
        $(".list-style-2 .checking-list-elments").each((i, el) => {
            const title = $(el).find(".title").text().trim();
            const items = $(el)
                .find("ul li")
                .map((j, li) => {
                    const link = $(li).find("a").attr("href");
                    const text = $(li).text().trim();
                    return link ? { text, link: fixUrl(link) } : text;
                })
                .get();

            lists.push({
                title,
                items,
            });
        });

        return {
            heroImage,
            aboutUs: aboutUsParagraphs,
            campusSchools,
            lists,
        };
    } catch (error) {
        console.error("Error scraping Italy-Azerbaijan University page:", error);
        return {};
    }
}
