import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 500;
const MAX_URLS = 50_000;
const ORIGIN = "https://kosofeinsideout.com";

export async function GET() {
    const ids: number[] = [];
    let cursor = 0;

    while (ids.length <= MAX_URLS) {
        const { data, error } = await supabase
            .from("articles")
            .select("id")
            .eq("published", true)
            .gt("id", cursor)
            .order("id", { ascending: true })
            .limit(PAGE_SIZE);

        if (error || !data || data.some(({ id }) => !Number.isSafeInteger(id) || id <= cursor)) {
            return new Response("Article sitemap temporarily unavailable.", { status: 503 });
        }
        if (data.length === 0) break;

        ids.push(...data.map(({ id }) => id));
        cursor = data[data.length - 1].id;
    }

    if (ids.length === 0 || ids.length > MAX_URLS) {
        return new Response("Article sitemap temporarily unavailable.", { status: 503 });
    }

    const entries = ids.map((id) => `<url><loc>${ORIGIN}/articles/${id}</loc></url>`).join("\n");
    return new Response(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`,
        { headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, s-maxage=3600",
        } },
    );
}
