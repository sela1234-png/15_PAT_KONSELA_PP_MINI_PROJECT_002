
export async function getProductById(id) {
    try {
        const headers = await headerToken();
        const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/products/${id}`, {
            method: "GET",
            headers,
            cache: "no-store",
        });

        if (!res.ok) return null;
        const data = await res.json();
        const p = data?.payload;
        return {
            productId: p.productId,
            name: p.productName || p.name,
            price: p.price,
            imageUrl: p.imageUrl,
            description: p.description || "A deep cleansing foam with BHA and Tea tree unclogs pores and exfoliates dead skin cells, leaving a refreshed finish.",
            star: p.star ?? 5,
            colors: p.colors || ["green", "gray"],
            sizes: p.sizes || ["s", "m", "l"]
        };
    } catch (error) {
        console.error("Fetch error:", error);
        return null;
    }
}