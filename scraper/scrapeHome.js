import axios from "axios";
import { load } from "cheerio";

const BASE_URL = "https://www.ada.edu.az/en";

export async function scrapeHome() {
    try {
        console.log("Scraping Home page...");
        const { data: html } = await axios.get(BASE_URL);
        const $ = load(html);

        // 1️ Swiper Items
        const swiperItems = [];
        $(".swiper-slide .item-box").each((i, el) => {
            const title = $(el).find(".title span").text().trim();
            const link = $(el).find(".title").attr("href");
            const category = $(el).find(".category-name").text().trim();
            const img = $(el).find("img").attr("src");

            swiperItems.push({
                title,
                category,
                link: link.startsWith("/") ? `${BASE_URL}${link}` : link,
                image: img.startsWith("/") ? `${BASE_URL}${img}` : img,
            });
        });

        // 2️ Tabs Section (Studying at ADA / Financial Aid / ADA Experience)
        const tabs = [];
        $(".cs-tab-contents .tab").each((i, tab) => {
            const tabTitle = $(".cs-tab-nav-item").eq(i).text().trim();
            const contentText = $(tab).find("p").text().trim();
            const buttons = [];
            $(tab).find(".button-list-box a").each((j, a) => {
                const btnText = $(a).text().trim();
                const btnLink = $(a).attr("href");
                buttons.push({
                    text: btnText,
                    link: btnLink.startsWith("/") ? `${BASE_URL}${btnLink}` : btnLink,
                });
            });

            tabs.push({
                tabTitle,
                content: contentText,
                buttons,
            });
        });

        // 3️ Campuses
        const campuses = [];
        $(".grid-item-style-1").each((i, el) => {
            const title = $(el).find(".grid-title").text().trim();
            const description = $(el).find(".grid-description").text().trim();
            const link = $(el).find(".grid-url").attr("href");
            const img = $(el).find("img").attr("src");

            campuses.push({
                title,
                description,
                link: link.startsWith("/") ? `${BASE_URL}${link}` : link,
                image: img.startsWith("/") ? `${BASE_URL}${img}` : img,
            });
        });

        // 4️ Counters
        const counters = [];
        $(".counter-grid").each((i, el) => {
            const number = $(el).find(".count").first().text().trim();
            const label = $(el).find(".count-bottom span").text().trim();
            counters.push({
                label,
                number,
            });
        });

        // 5️ #ADA4ALL Slider
        const ada4all = [];
        $(".ada-4all-slider .swiper-slide").each((i, el) => {
            const img = $(el).find("img").attr("src");
            if (img) {
                ada4all.push({
                    image: img.startsWith("/") ? `${BASE_URL}${img}` : img,
                });
            }
        });

        // Return all data
        return {
            swiperItems,
            tabs,
            campuses,
            counters,
            ada4all,
        };
    } catch (error) {
        console.error("Error scraping Home page:", error);
        return {};
    }
}
