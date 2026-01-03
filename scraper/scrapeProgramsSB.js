import axios from "axios";
import { load } from "cheerio";
import { scrapeSchoolSB } from "./scrapeSchoolSB.js";

function slugFromUrl(url) {
    return url.split("/").filter(Boolean).pop();
}

function cleanText(text) {
    return text.replace(/\s+/g, " ").trim();
}

// Utility to extract tables (for curriculum)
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

export async function scrapeProgramsSB() {
    const schoolData = await scrapeSchoolSB();
    if (!schoolData?.programs) return {};

    const undergraduatePrograms = schoolData.programs
        .filter(p => p.level.toLowerCase().includes("undergraduate"))
        .flatMap(p =>
            p.programs.map(prg => ({ name: prg.name, url: prg.link }))
        );

    const graduatePrograms = schoolData.programs
        .filter(
            p =>
                p.level.toLowerCase().includes("graduate") &&
                !p.level.toLowerCase().includes("undergraduate")
        )
        .flatMap(p =>
            p.programs.map(prg => ({ name: prg.name, url: prg.link }))
        );

    const result = {
        SBPrograms: {
            undergraduate: [],
            graduate: [],
        },
    };

    // ===== SCRAPE UNDERGRADUATE PROGRAMS =====
    for (const program of undergraduatePrograms) {
        try {
            const { data: html } = await axios.get(program.url);
            const $ = load(html);

            const overviewSection = $("section.text-content").first();
            const title = cleanText(
                overviewSection.find("h2.title").first().text()
            );
            const paragraphs = overviewSection
                .find("p")
                .map((_, p) => cleanText($(p).text()))
                .get()
                .filter(Boolean);

            // Curriculum (if exists)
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
                    curriculum.push({ category, table });
                });

            result.SBPrograms.undergraduate.push({
                id: slugFromUrl(program.url),
                level: "Undergraduate",
                title,
                url: program.url,
                overview: { paragraphs },
                curriculum,
            });
        } catch (error) {
            console.error(
                `Failed to scrape undergraduate SB program: ${program.url}`,
                error
            );
        }
    }

    // ===== SCRAPE GRADUATE PROGRAMS =====
    for (const program of graduatePrograms) {
        try {
            const { data: html } = await axios.get(program.url);
            const $ = load(html);

            const overviewSection = $("section.text-content").first();
            const title = cleanText(
                overviewSection.find("h2.title").first().text()
            );
            const paragraphs = overviewSection
                .find("p")
                .map((_, p) => cleanText($(p).text()))
                .get()
                .filter(Boolean);

            // Stats Section 
            const stats = [];
            $("section.countr-section .counter-grid").each((_, el) => {
                const $el = $(el);

                const value = cleanText(
                    $el.find(".count-head .count").first().text()
                );

                const percentEl = $el.find(".count-head .count").eq(1);
                const percent = percentEl.length
                    ? cleanText(percentEl.text())
                    : null;

                const label = cleanText(
                    $el.find(".count-bottom span").text()
                );

                if (value || label) {
                    stats.push({
                        value,
                        percent, // "%" or null
                        label,
                    });
                }
            });

            // ===== Graduate Curriculum (if exists) =====
            const curriculum = [];
            $("section")
                .has("h2.title:contains('What you study')")
                .find(".accordion ul > li")
                .each((_, li) => {
                    const category = cleanText($(li).find("h4.ac-title").text());
                    const tableEl = $(li).find("table");
                    if (!tableEl.length) return;

                    const table = extractTable(tableEl, $);
                    curriculum.push({ category, table });
                });

            result.SBPrograms.graduate.push({
                id: slugFromUrl(program.url),
                level: "Graduate",
                title,
                url: program.url,
                overview: { paragraphs },
                stats,
                curriculum,
            });
        } catch (error) {
            console.error(
                `Failed to scrape graduate SB program: ${program.url}`,
                error
            );
        }
    }


    return result;
}
