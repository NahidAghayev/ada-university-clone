import axios from "axios";
import { load } from "cheerio";

const BASE_URL = "https://www.ada.edu.az";

// Helper function to fix URLs
function fixUrl(url) {
    if (!url) return "";
    if (url.startsWith("/")) return `${BASE_URL}${url}`;
    return url;
}

export async function scrapeUndergraduate() {
    try {
        console.log("Scraping Undergraduate Admission page...");
        const { data: html } = await axios.get(`${BASE_URL}/en/admission/undergraduate`);
        const $ = load(html);

        const sections = [];

        // Loop through all main sections
        $(".col-lg-9 .main-team-anchor").each((i, el) => {
            const sectionId = $(el).attr("id") || "";
            const title = $(el).find("h2.title").text().trim();

            // Content
            const content = [];

            $(el).find(".content").children().each((i, child) => {
                const tagName = child.tagName.toLowerCase();

                if (tagName === "p") {
                    const paragraphText = $(child).text().replace(/\s+/g, " ").trim();
                    if (paragraphText) content.push(paragraphText);
                } else if (tagName === "ul") {
                    const listItems = [];
                    const listLinks = [];

                    $(child).find("li").each((j, li) => {
                        const liText = $(li).text().replace(/\s+/g, " ").trim();
                        if (liText) listItems.push(liText);

                        // Check for <a> inside li
                        $(li).find("a").each((k, a) => {
                            const href = $(a).attr("href");
                            if (href) listLinks.push(fixUrl(href));
                        });
                    });

                    if (listItems.length > 0) {
                        content.push({
                            list: listItems,
                            links: listLinks.length > 0 ? listLinks : undefined
                        });
                    }
                }
            });


            // elementToProof array 
            const elementToProof = [];
            $(el).find(".elementToProof").each((j, proofEl) => {
                const text = $(proofEl).text().replace(/\s+/g, ' ').trim();
                if (text) elementToProof.push(text);
            });

            // Programs table 
            const programs = [];
            $(el).find(".table-style-2 table").each((j, table) => {
                const schools = [];
                // Get school headers
                $(table).find("thead th").each((k, th) => {
                    schools.push($(th).text().trim());
                });

                // Get program names and links
                $(table).find("tbody tr").each((k, tr) => {
                    $(tr).find("td").each((m, td) => {
                        const linkEl = $(td).find("a.plink");
                        const programName = linkEl.text().trim();
                        const link = fixUrl(linkEl.attr("href"));
                        if (programName && schools[m]) {
                            programs.push({
                                school: schools[m],
                                program: programName,
                                link,
                            });
                        }
                    });
                });
            });

            // Video iframe
            let video = null;
            const iframe = $(el).find("iframe").first();
            if (iframe.length) {
                video = iframe.attr("src");
            }

            sections.push({
                sectionId,
                title,
                content,
                ...(programs.length > 0 && { programs }),
                ...(video && { video }),
                ...(elementToProof.length > 0 && { elementToProof }),
            });
        });

        return sections;

    } catch (error) {
        console.error("Error scraping Undergraduate Admission page:", error);
        return [];
    }
}
