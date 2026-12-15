"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";

import ProductGrid from "@/components/products/ProductGrid";
import ProductFilters from "@/components/products/ProductFilters";
import products from "@/data/products";

export default function Home() {
  const searchParams = useSearchParams();

  // search query from uRL
  const searchQuery = searchParams.get("search") || "";

  // Selected filter states
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState("all");

  // Get unique categories from product data
  // Our dataset contains multiple products belonging to the same category. Set() removes duplicate categories.
  const categories = [...new Set(products.map((product) => product.category))];

  // Filter products
  const filteredProducts = products.filter((product) => {
    // search filtering

    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());

    // Category filtering
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    // Price filtering
    let matchesPrice = true;

    if (priceRange === "under1000") {
      matchesPrice = product.price < 1000;
    } else if (priceRange === "1000-3000") {
      matchesPrice = product.price >= 1000 && product.price <= 3000;
    } else if (priceRange === "3000-5000") {
      matchesPrice = product.price > 3000 && product.price <= 5000;
    } else if (priceRange === "above5000") {
      matchesPrice = product.price > 5000;
    }

    return matchesCategory && matchesPrice && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">

      {/* Page Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">
          Explore Products
        </h1>

        <p className="mt-2 text-secondary">
          Discover products you love.
        </p>
      </div>

      {/* Product Count */}
      <p className="mb-6 text-sm text-secondary">
        Showing {filteredProducts.length} of {products.length} products
      </p>

      {/* Filters and Products */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">

        {/* Sidebar */}
        <ProductFilters
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
        />

        {/* Product Listing */}
        <div>
          {filteredProducts.length > 0 ? (
            <ProductGrid products={filteredProducts} />
          ) : (
            <div className="rounded-2xl border border-border bg-white p-10 text-center">
              <h2 className="text-lg font-semibold text-foreground">
                No products found
              </h2>
              <p className="mt-2 text-sm text-secondary">
                Try changing your filters to see more products.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
