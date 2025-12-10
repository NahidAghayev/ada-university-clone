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

export async function scrapeAboutADA() {
    try {
        console.log("Scraping About ADA University page...");
        const { data: html } = await axios.get(`${BASE_URL}/en/about/ada-university`);
        const $ = load(html);

        // 1️ Video
        let video = null;
        const videoEl = $(".page-heading-content video source").first();
        if (videoEl.length) {
            const videoSrc = videoEl.attr("src");
            video = { video: fixUrl(videoSrc) };
        }

        // 2️ Our Story
        const storyEl = $("section.text-content.pt-0.pb-0.mb-5")
            .has("h2.title:contains('Our Story')")
            .first();

        const storyParagraphs = storyEl.find("p").map((i, p) => {
            const $p = $(p);
            const text = $p.text().trim();

            // Check if <a> exists inside the paragraph
            const linkEl = $p.find("a").first();
            const link = linkEl.length ? linkEl.attr("href") : null;

            return {
                text,
                link: link ? link : null
            };
        }).get();

        const ourStory = { paragraphs: storyParagraphs };

        // 3️ Mission & Vision
        const missionVision = [];
        $(".pt-0.pb-4 .content-panel").each((i, el) => {
            const title = $(el).find(".title").text().trim();
            const description = $(el).find(".description p").text().trim();
            missionVision.push({ title, description });
        });

        // 4️ Core Values, Schools, Students, Alumni
        const checkingLists = [];
        $(".panel-checking-list .checking-list-elments").each((i, el) => {
            const title = $(el).find(".title").text().trim();
            const items = $(el)
                .find("ul li")
                .map((j, li) => $(li).clone().children("i").remove().end().text().trim())
                .get();
            checkingLists.push({ title, items });
        });

        // 5️ Diversity / Description Section
        const diversityEl = $(".row-content-panel .content-panel .description p");
        const diversity = diversityEl.map((i, el) => $(el).text().trim()).get();

        // 6️ Our Brand Section 
        const brandSectionEl = $("section.text-content .headline:contains('Our Brand')").closest("section");
        const brandParagraphs = brandSectionEl.find(".container p").map((i, el) => $(el).text().trim()).get();
        const ourBrand = { paragraphs: brandParagraphs };

        // 7️ Brand Assets
        const brandAssets = [];
        $(".container-brand-assets .brand-assets-item").each((i, el) => {
            const title = $(el).find(".item-header .title").text().trim();
            const downloadLink = $(el).find(".item-header .download-btn").attr("href");
            const image = $(el).find(".brand-image img").attr("src");
            const description = $(el).find(".description").text().trim();
            brandAssets.push({
                title,
                download: downloadLink ? fixUrl(downloadLink) : null,
                image: image ? fixUrl(image) : null,
                description: description || null,
            });
        });

        // 8️ Brand Colors
        const brandColors = [];
        $(".col-brand-color-hex .hex-box").each((i, el) => {
            const name = $(el).find(".hex-name").text().trim();
            const hex = $(el).find("input.hex-code").val().trim();
            brandColors.push({ name, hex });
        });

        return {
            video,
            ourStory,
            missionVision,
            checkingLists,
            diversity,
            ourBrand,
            brandAssets,
            brandColors,
        };
    } catch (error) {
        console.error("Error scraping About ADA University page:", error);
        return {};
    }
}
