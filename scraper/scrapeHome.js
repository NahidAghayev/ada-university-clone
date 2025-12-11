import axios from "axios";
import { load } from "cheerio";

const BASE_URL = "https://www.ada.edu.az";

// Helper function to fix URLs
function fixUrl(url) {
    if (!url) return "";
    if (url.startsWith("/media/") || url.startsWith("/assets/"))
        return `https://www.ada.edu.az${url}`;
    if (url.startsWith("/")) return `${BASE_URL}${url}`;
    return url;
}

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
                link: fixUrl(link),
                image: fixUrl(img),
            });
        });

        // 2️ Tabs Section
        const tabs = [];
        $(".cs-tab-contents .tab").each((i, tab) => {
            const tabTitle = $(".cs-tab-nav-item").eq(i).text().trim();

            // Collect all <p> tags as separate strings
            const contentParagraphs = [];
            $(tab).find("p").each((i, p) => {
                const text = $(p).text().trim();
                if (text) contentParagraphs.push(text);
            });

            const buttons = [];
            $(tab).find(".button-list-box a").each((j, a) => {
                const btnText = $(a).text().trim();
                const btnLink = $(a).attr("href");
                buttons.push({
                    text: btnText,
                    link: fixUrl(btnLink),
                });
            });

            tabs.push({
                tabTitle,
                content: contentParagraphs,
                buttons,
            });
        });

        // 3️ Campuses
        const campuses = [];
        $("section")
            .has(".container.conatiner-item-pt-style-1")
            .find(".grid-item-style-1")
            .each((i, el) => {
                const title = $(el).find(".grid-title").text().trim();
                const description = $(el).find(".grid-description").text().trim();
                const link = $(el).find(".grid-url").attr("href");
                const img = $(el).find("img").attr("src");

                campuses.push({
                    title,
                    description,
                    link: fixUrl(link),
                    image: fixUrl(img),
                });
            });

        // 4️ Counters
        const counters = [];
        $(".counter-grid").each((i, el) => {
            const icon = $(el).find(".icon img").attr("src");

            // Main number (first .count)
            const mainNum = $(el).find(".count").first().text().trim();

            // Check if a second .count exists (example: "%")
            let suffix = "";
            const allCounts = $(el).find(".count");
            if (allCounts.length > 1) {
                const second = $(allCounts[1]).text().trim();
                if (second) suffix = second;
            }

            const number = suffix ? `${mainNum}${suffix}` : mainNum;

            const label = $(el).find(".count-bottom span").text().trim();

            counters.push({
                label,
                number,
                icon: fixUrl(icon),
            });
        });

        // 5️ #ADA4ALL Slider
        const ada4all = [];
        $(".ada-4all-slider .swiper-slide").each((i, el) => {
            const img = $(el).find("img").attr("src");
            if (img) {
                ada4all.push({
                    image: fixUrl(img),
                });
            }
        });

        // 6️ Background Video
        let video = null;
        const videoEl = $(".cs-slide-paralax-bg video source").first();
        if (videoEl.length) {
            const videoSrc = videoEl.attr("src");
            video = {
                video: fixUrl(videoSrc),
            };
        }

        // 7️ Meet Our Alumni
        let alumni = null;
        const alumniSection = $("section.pb-5 .headline:contains('Meet Our Alumni')").closest("section");

        if (alumniSection.length) {
            alumniSection.find(".large-single-item").each((i, el) => {
                const title = alumniSection.find(".headline .title").text().trim();
                const learnMoreLink = alumniSection.find(".headline a").attr("href");

                const thumbnail = $(el).find("img#youtube-cover-player").attr("src");
                const youtubeUrl = $(el).find("iframe#youtube-player").attr("src");

                alumni = {
                    title,
                    learnMore: fixUrl(learnMoreLink),
                    thumbnail: fixUrl(thumbnail),
                    video: youtubeUrl ? fixUrl(youtubeUrl) : null,
                };
            });
        }

        // 8️ Alumni Community Section
        let alumniText = null;

        const alumniTextSection = $("section.text-content .large-single-item");

        if (alumniTextSection.length) {
            const title = alumniTextSection.find(".title").text().trim();

            const paragraphs = [];
            alumniTextSection.find(".description p").each((i, p) => {
                const text = $(p).text().trim();
                if (text) paragraphs.push(text);
            });

            alumniText = {
                title,
                description: paragraphs,
            };
        }

        // Return all scraped data
        return {
            video,
            swiperItems,
            tabs,
            campuses,
            counters,
            alumni,
            alumniText,
            ada4all,
        };
    } catch (error) {
        console.error("Error scraping Home page:", error);
        return {};
    }
}
