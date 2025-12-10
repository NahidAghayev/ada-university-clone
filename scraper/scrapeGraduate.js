import axios from "axios";
import { load } from "cheerio";

const BASE_URL = "https://www.ada.edu.az";

// Helper function to fix relative URLs
function fixUrl(url) {
    if (!url) return "";
    if (url.startsWith("/")) return `${BASE_URL}${url}`;
    return url;
}

export async function scrapeGraduate() {
    try {
        console.log("Scraping Graduate Admission page...");
        const { data: html } = await axios.get(`${BASE_URL}/en/admission/graduate`);
        const $ = load(html);

        const sections = [];

        // Loop through all main sections
        $(".col-lg-9 .main-team-anchor").each((i, el) => {
            const sectionId = $(el).attr("id") || "";
            const title = $(el).find("h2.title").text().trim();

            // CONTENT: Array of paragraphs and lists
            const content = [];
            $(el).find(".content").children().each((j, child) => {
                const tag = child.tagName.toLowerCase();

                if (tag === "p") {
                    const text = $(child).text().replace(/\s+/g, ' ').trim();
                    if (text) content.push(text);
                } else if (tag === "ul") {
                    const listItems = [];
                    const listLinks = [];
                    $(child)
                        .find("li")
                        .each((k, li) => {
                            const liText = $(li).text().trim();
                            const liLinkEl = $(li).find("a").first();
                            const liLink = liLinkEl.length ? fixUrl(liLinkEl.attr("href")) : null;

                            listItems.push(liText);
                            listLinks.push(liLink);
                        });
                    content.push({ list: listItems, links: listLinks });
                }
            });

            // Programs table
            const programs = [];
            $(el).find(".table-style-2 table").each((j, table) => {
                const schools = [];
                $(table).find("thead th").each((k, th) => {
                    schools.push($(th).text().trim());
                });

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
            });
        });

        return sections;
    } catch (error) {
        console.error("Error scraping Graduate Admission page:", error);
        return [];
    }
}
