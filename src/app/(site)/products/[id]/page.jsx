
import { getProductById } from "@/services/product";
import ProductDetailView from "@/components/ProductDetailView";

export default async function ProductPage({ params }) {
    const { id } = params;
    const product = await getProductById(id);

    if (!product) {
        return (
            <div className="flex justify-center items-center h-screen">
                <p className="text-gray-500">Product not found.</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            <ProductDetailView product={product} />
        </div>
    );
}