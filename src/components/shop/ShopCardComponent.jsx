import Link from "next/link";
import Image from "next/image";
import { StarRow } from "../ProductCardComponent";
import { getAllProducts } from "@/service/product.service";
import FilterSidebar from "./FilterSidebar";

const categoryTone = {
  Skincare: "bg-sky-50 text-sky-800",
  Makeup: "bg-violet-50 text-violet-800",
  Fragrance: "bg-amber-50 text-amber-900",
  Haircare: "bg-emerald-50 text-emerald-900",
};

function badgeClass(label) {
  return categoryTone[label] ?? "bg-indigo-50 text-indigo-800";
}

const btnClass =
  "mt-2 block w-full rounded-xl border border-gray-900 bg-gray-900 py-2.5 text-center text-sm font-medium text-white transition hover:bg-gray-800";

export default async function ShopCardComponent() {
  const products = (await getAllProducts()) || [];

  console.log("PRODUCTS:", products);

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
      <FilterSidebar />
      {products.map((product) => (
        <article
          key={product.productId}
          className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="relative aspect-square overflow-hidden">
            <Image
              src={product.imageUrl}
              alt={product.productName}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover"
            />
          </div>

          < div className="flex flex-1 flex-col gap-3 p-5" >
            <div>
              <h3 className="font-semibold text-gray-900">
                {product.productName}
              </h3>
              <p className="text-sm text-gray-500 line-clamp-2">
                {product.description}
              </p>
            </div>

            <StarRow />

            <div className="mt-auto flex justify-between items-end">
              <p className="text-xl font-semibold text-gray-900">
                ${product.price}
              </p>

              <span className="rounded-full px-2.5 py-1 text-xs font-medium bg-gray-100 text-gray-700">
                Product
              </span>
            </div>


            <link href={`/products/${product.productId}`} className={btnClass}>
              View Product
            </link>
          </div >
        </article >
      ))
      }
    </div >
  );
}
