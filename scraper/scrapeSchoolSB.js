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

export async function scrapeSchoolSB() {
    try {
        console.log("Scraping School of Business (SB) page...");
        const { data: html } = await axios.get(`${BASE_URL}/en/schools/sb`);
        const $ = load(html);

        // Description
        const descriptionSection = $(".text-content");
        const descriptionParagraphs = descriptionSection.find("p").map((i, el) => $(el).text().trim()).get();
        const description = descriptionParagraphs.join("\n");

        // Links in description
        const descriptionLinks = descriptionSection.find("a").map((i, el) => fixUrl($(el).attr("href"))).get();

        // Stats
        const stats = [];
        $(".countr-section .counter-grid").each((i, el) => {
            const title = $(el).find(".count-bottom span").text().trim();
            const value = $(el).find(".count-head .count").first().text().trim();
            const image = $(el).find(".count-head .icon img").attr("src");
            stats.push({
                title,
                value,
                image: image ? fixUrl(image) : null
            });
        });

        // Programs
        const programs = [];
        $(".col-12.school-programs .item").each((i, el) => {
            const level = $(el).find("h4").text().trim();
            const image = $(el).find(".back-img img").attr("src");
            const programLinks = $(el)
                .find("a.text-center")
                .map((i, a) => ({
                    name: $(a).text().replace(/\s*›|\s*→|\s*$/g, "").trim(),
                    link: fixUrl($(a).attr("href")),
                }))
                .get();

            programs.push({
                level,
                image: image ? fixUrl(image) : null,
                programs: programLinks
            });
        });

        // Dean
        const dean = [];
        $(".comment-pic-block").each((i, el) => {
            const text = $(el).next("blockquote").find("p").text().trim().replace(/[\u201c\u201d]/g, '');
            const cite = $(el).next("blockquote").find("cite");
            const name = cite.find("a").text().trim();
            const link = fixUrl(cite.find("a").attr("href"));
            const position = cite.find("strong").text().trim();
            const image = $(el).find("img").attr("src");

            dean.push({
                text,
                name,
                link,
                position,
                image: image ? fixUrl(image) : null
            });
        });

        // Faculty members
        const faculty = [];
        $(".main-team-anchor .grid-item-style-2").each((i, el) => {
            const sectionTitle = $(el).closest(".main-team-anchor").find(".headline .title").text().trim();
            if (sectionTitle !== "Meet Our Faculty") return;

            const name = $(el).find(".grid-title").text().trim();
            const fullDesc = $(el).find(".grid-description").text().trim();
            const position = $(el).find(".grid-description b").text().trim();
            const department = fullDesc.replace(position, "").trim().replace(/^\s*,?\s*/, "");
            const link = fixUrl($(el).find("a.grid-url").attr("href"));
            const image = $(el).find(".image img").attr("src");

            faculty.push({
                name,
                position,
                department,
                link,
                image: image ? fixUrl(image) : null
            });
        });

        // Staff members
        const staff = [];
        $(".main-team-anchor .grid-item-style-2").each((i, el) => {
            const sectionTitle = $(el).closest(".main-team-anchor").find(".headline .title").text().trim();
            if (sectionTitle !== "Staff Members") return;

            const name = $(el).find(".grid-title").text().trim();
            const fullDesc = $(el).find(".grid-description").text().trim();
            const position = $(el).find(".grid-description b").text().trim();
            const department = fullDesc.replace(position, "").trim().replace(/^\s*,?\s*/, "");
            const link = fixUrl($(el).find("a.grid-url").attr("href"));
            const image = $(el).find(".image img").attr("src");

            staff.push({
                name,
                position,
                department,
                link,
                image: image ? fixUrl(image) : null
            });
        });

        return {
            description,
            descriptionLinks,
            stats,
            programs,
            dean,
            faculty,
            staff
        };

    } catch (error) {
        console.error("Error scraping School of Business page:", error);
        return {};
    }
}
