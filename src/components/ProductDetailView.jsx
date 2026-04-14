"use client";
import { useState } from "react";

export default function ProductDetailView({ product }) {
    const [selectedColor, setSelectedColor] = useState("green");
    const [selectedSize, setSelectedSize] = useState("s");
    const [quantity, setQuantity] = useState(1);

    return (
        <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-12 font-sans">
            <div className="bg-[#F8F8F8] rounded-2xl p-12 flex justify-center items-center relative">
                <img src={product.imageUrl} alt={product.name} className="h-[450px] object-contain" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/50 p-4 rounded-full">  </div>
                </div>
            </div>
            <div className="flex flex-col space-y-6">
                <div>
                    <div className="flex items-center justify-between">
                        <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
                        <div className="flex text-yellow-400">{"★".repeat(product.star)}</div>
                    </div>
                    <div className="mt-4 flex items-baseline gap-3">
                        <span className="text-3xl font-bold text-[#1D2A5B]">${product.price}.00</span>
                        <span className="text-gray-400 line-through text-lg">${product.oldPrice}.00</span>
                    </div>
                </div>
                <div className="space-y-3">
                    <p className="text-sm font-bold text-gray-700">Choose a color</p>
                    <div className="flex gap-3">
                        {product.colors.map((color) => (
                            <button
                                key={color}
                                onClick={() => setSelectedColor(color)}
                                className={`px-6 py-2 rounded-full border text-sm capitalize transition ${selectedColor === color ? "bg-[#7EE0AD] border-[#7EE0AD] text-white" : "bg-gray-100 border-transparent text-gray-500"
                                    }`}
                            >
                                {color}
                            </button>
                        ))}
                    </div>
                    <p className="text-xs text-gray-400">Selected: {selectedColor}</p>
                </div>
                <div className="space-y-3">
                    <p className="text-sm font-bold text-gray-700">Choose a size</p>
                    <div className="flex gap-3">
                        {product.sizes.map((size) => (
                            <button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                className={`w-10 h-10 rounded-full border flex items-center justify-center uppercase text-sm font-medium ${selectedSize === size ? "border-blue-600 bg-blue-50 text-blue-600" : "border-gray-200 text-gray-400"
                                    }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>

                <p className="text-gray-600 leading-relaxed text-sm">{product.description}</p>

                <div className="flex items-center gap-4 pt-4">
                    <div className="flex items-center border border-gray-200 rounded-lg">
                        <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-4 py-2 border-r">-</button>
                        <span className="px-6 font-medium">{quantity}</span>
                        <button onClick={() => setQuantity(q => q + 1)} className="px-4 py-2 border-l">+</button>
                    </div>
                    <button className="flex-1 bg-[#1D2A5B] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition">
                        <span>🛍️</span> Add to cart
                    </button>
                </div>
                <div className="mt-8 p-4 border border-gray-100 rounded-2xl bg-gray-50/50">
                    <div className="flex items-center gap-3 text-gray-800 font-medium">
                        <span className="text-xl">🔄</span> Free 30-day returns
                    </div>
                    <p className="text-xs text-gray-400 mt-1 ml-8">See return policy details in cart.</p>
                </div>
            </div>
        </div>
    );
}