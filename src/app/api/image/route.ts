export async function GET(request: Request) {
    const url = new URL(request.url).searchParams.get("url");

    if (!url || !url.startsWith("https://photos.smugmug.com/")) {
        return new Response("Invalid URL", { status: 400 });
    }

    try {
        const response = await fetch(url, {
            redirect: "error",
            cache: "no-store",
        });

        if (!response.ok) {
            return new Response("Image request failed", { status: 502 });
        }

        const contentType = response.headers.get("Content-Type");

        if (!contentType?.startsWith("image/")) {
            return new Response("Invalid image", { status: 502 });
        }

        const filename = new URL(url).pathname.split("/").pop() || "image.jpg";

        return new Response(response.body, {
            headers: {
                "Content-Type": contentType,
                "Content-Disposition": `inline; filename="${filename.replace(
                    /[^a-zA-Z0-9._-]/g,
                    "_"
                )}"`,
                "Cache-Control": "private, max-age=3600",
                "X-Content-Type-Options": "nosniff",
            },
        });
    } catch {
        return new Response("Image request failed", { status: 502 });
    }
}
