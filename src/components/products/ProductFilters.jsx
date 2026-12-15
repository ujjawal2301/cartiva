export default function ProductFilters({
  categories,
  selectedCategory,
  setSelectedCategory,
  priceRange,
  setPriceRange,
}) {
  return (
    <aside className="h-fit rounded-2xl border border-border bg-white p-5">

      {/* Category Filters */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          Categories
        </h2>

        <div className="space-y-3">
          <button
            onClick={() => setSelectedCategory("All")}
            className={`block w-full text-left text-sm transition ${
              selectedCategory === "All"
                ? "font-semibold text-primary"
                : "text-secondary hover:text-primary"
            }`}
          >
            All Products
          </button>

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`block w-full text-left text-sm transition ${
                selectedCategory === category
                  ? "font-semibold text-primary"
                  : "text-secondary hover:text-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="my-6 border-t border-border" />

      {/* Price Filter */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          Price Range
        </h2>

        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm text-secondary">
            <input
              type="radio"
              name="price"
              checked={priceRange === "all"}
              onChange={() => setPriceRange("all")}
              className="accent-primary"
            />
            All Prices
          </label>

          <label className="flex items-center gap-2 text-sm text-secondary">
            <input
              type="radio"
              name="price"
              checked={priceRange === "under1000"}
              onChange={() => setPriceRange("under1000")}
              className="accent-primary"
            />
            Under ₹1,000
          </label>

          <label className="flex items-center gap-2 text-sm text-secondary">
            <input
              type="radio"
              name="price"
              checked={priceRange === "1000-3000"}
              onChange={() => setPriceRange("1000-3000")}
              className="accent-primary"
            />
            ₹1,000 – ₹3,000
          </label>

          <label className="flex items-center gap-2 text-sm text-secondary">
            <input
              type="radio"
              name="price"
              checked={priceRange === "3000-5000"}
              onChange={() => setPriceRange("3000-5000")}
              className="accent-primary"
            />
            ₹3,000 – ₹5,000
          </label>

          <label className="flex items-center gap-2 text-sm text-secondary">
            <input
              type="radio"
              name="price"
              checked={priceRange === "above5000"}
              onChange={() => setPriceRange("above5000")}
              className="accent-primary"
            />
            Above ₹5,000
          </label>
        </div>
      </div>

    </aside>
  );
}