import axios from "axios";
import { load } from "cheerio";
import { scrapeSchoolSITE } from "./scrapeSchoolSITE.js";

function slugFromUrl(url) {
    return url.split("/").filter(Boolean).pop();
}

function cleanText(text) {
    return text.replace(/\s+/g, " ").trim();
}

function extractTable($table, $) {
    const headers = [];
    $table.find("thead th").each((_, th) => {
        headers.push(cleanText($(th).text()));
    });

    const rows = [];
    $table.find("tbody tr").each((_, tr) => {
        const row = {};
        $(tr)
            .find("td")
            .each((i, td) => {
                row[headers[i]] = cleanText($(td).text());
            });
        rows.push(row);
    });

    return { headers, rows };
}

export async function scrapeProgramsSITE() {
    const schoolData = await scrapeSchoolSITE();

    if (!schoolData?.programs) return {};

    const undergraduatePrograms = schoolData.programs
        .filter(p =>
            p.level.toLowerCase().includes("undergraduate")
        )
        .flatMap(p =>
            p.programs.map(prg => ({
                name: prg.name,
                url: prg.link
            }))
        );

    const result = {
        SITEPrograms: {
            undergraduate: []
        }
    };

    for (const program of undergraduatePrograms) {
        try {
            const { data: html } = await axios.get(program.url);
            const $ = load(html);

            /* ===============================
               SECTION 1: PROGRAM OVERVIEW
            =============================== */

            const overviewSection = $("section.text-content").first();
            const title = cleanText(
                overviewSection.find("h2.title").first().text()
            );

            const paragraphs = overviewSection
                .find("p")
                .map((_, p) => cleanText($(p).text()))
                .get()
                .filter(Boolean);

            /* ===============================
               SECTION 2: CURRICULUM (ACCORDION)
            =============================== */

            const curriculum = [];

            $("section")
                .has("h2.title:contains('What you study')")
                .find(".accordion ul > li")
                .each((_, li) => {
                    const category = cleanText(
                        $(li).find("h4.ac-title").text()
                    );

                    const tableEl = $(li).find("table");
                    if (!tableEl.length) return;

                    const table = extractTable(tableEl, $);

                    curriculum.push({
                        category,
                        table
                    });
                });

            result.SITEPrograms.undergraduate.push({
                id: slugFromUrl(program.url),
                level: "Undergraduate",
                title,
                url: program.url,
                overview: { paragraphs },
                curriculum
            });

        } catch (error) {
            console.error(`Failed to scrape program: ${program.url}`, error);
        }
    }

    return result;
}
