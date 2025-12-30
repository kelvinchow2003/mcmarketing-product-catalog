"use client";

import { useState } from 'react';

import dynamic from 'next/dynamic';

import { products } from '@/app/data/products'; // Ensure this path matches your file structure

// 1. DYNAMIC IMPORT (Fixes "Window not defined" error)

const ProductDesigner = dynamic(() => import('@/components/ProductDesginer'), { 

  ssr: false,

  loading: () => <div className="p-10 text-center text-gray-500">Loading Studio...</div>

});

interface Product {

  id: number;

  name: string;

  price: number;

  image: string;

  description: string;

}

export default function Home() {

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
<main className="min-h-screen bg-gray-100 p-8">

      {/* Header */}
<header className="mb-12 text-center">
<h1 className="text-4xl font-extrabold text-gray-900 mb-2">MCMarketing Catalog</h1>
<p className="text-gray-600">Select a product to start customizing</p>
</header>

      {/* Product Grid */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">

        {products.map((product) => (
<div 

            key={product.id} 

            className="bg-white rounded-xl shadow-sm hover:shadow-xl transition duration-300 overflow-hidden cursor-pointer group"

            onClick={() => setSelectedProduct(product)}
>

            {/* Image Container */}
<div className="h-64 overflow-hidden bg-gray-50 relative p-6 flex items-center justify-center">
<img 

                src={product.image} 

                alt={product.name} 

                // "object-contain" prevents cropping

                className="max-w-full max-h-full object-contain group-hover:scale-110 transition duration-500"

              />
</div>

            {/* Text Details */}
<div className="p-6">
<div className="flex justify-between items-start mb-2">
<h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
<span className="bg-blue-100 text-blue-800 text-sm font-semibold px-2.5 py-0.5 rounded">

                  ${product.price.toFixed(2)}
</span>
</div>
<p className="text-gray-600 text-sm line-clamp-2">{product.description}</p>
<div className="mt-4 pt-4 border-t border-gray-100 flex items-center text-blue-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">

                Customize this item →
</div>
</div>
</div>

        ))}
</div>

      {/* Modal Overlay */}

      {selectedProduct && (
<div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
<ProductDesigner 

            productImage={selectedProduct.image} 

            onClose={() => setSelectedProduct(null)} 

          />
</div>

      )}
</main>

  );

}
 