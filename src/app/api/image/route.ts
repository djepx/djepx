export async function GET(request: Request) {
    const url = new URL(request.url).searchParams.get("url");

    if (!url) {
        return new Response("Missing URL", { status: 400 });
    }

    try {
        let target = new URL(url);

        for (let i = 0; i < 5; i++) {
            if (target.origin !== "https://photos.smugmug.com") {
                return new Response("Invalid URL", { status: 400 });
            }

            const response = await fetch(target, {
                redirect: "manual",
                cache: "no-store",
            });

            if ([301, 302, 303, 307, 308].includes(response.status)) {
                const location = response.headers.get("location");

                if (!location) {
                    return new Response("Invalid redirect", { status: 502 });
                }

                target = new URL(location, target);
                continue;
            }

            if (!response.ok) {
                return new Response(
                    `SmugMug returned HTTP ${response.status}`,
                    { status: 502 }
                );
            }

            const contentType = response.headers.get("Content-Type");

            if (!contentType?.startsWith("image/")) {
                return new Response("Invalid image", { status: 502 });
            }

            const filename = target.pathname.split("/").pop() || "image.jpg";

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
        }

        return new Response("Too many redirects", { status: 502 });
    } catch (error) {
        console.error("SmugMug proxy error:", error);

        return new Response("Upstream fetch failed", { status: 502 });
    }
}
