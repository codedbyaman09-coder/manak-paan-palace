'use client';

interface ProductFilterProps {
  filters: {
    category: string;
    search: string;
    sortBy: string;
  };
  onFilterChange: (filters: any) => void;
  totalProducts: number;
}

export default function ProductFilter({ filters, onFilterChange, totalProducts }: ProductFilterProps) {
  const categories = [
    'Meetha Paan',
    'Sada Paan',
    'Flavour Paan',
    'Chocolate Paan',
    'Special Paan',
    'Gulkand',
    'Supari',
    'Mouth Freshener'
  ];

  const sortOptions = [
    { value: 'name', label: 'Name (A-Z)' },
    { value: 'price-low', label: 'Price (Low to High)' },
    { value: 'price-high', label: 'Price (High to Low)' }
  ];

  const handleFilterChange = (key: string, value: string) => {
    onFilterChange({
      ...filters,
      [key]: value
    });
  };

  return (
    <div className="mb-12">
      {/* Filter Bar */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-dark-black mb-2">
              Search Products
            </label>
            <div className="relative">
              <input
                type="text"
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                placeholder="Search by name, description..."
                className="input-field pl-10"
              />
              <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-sm font-medium text-dark-black mb-2">
              Category
            </label>
            <select
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              className="input-field"
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label className="block text-sm font-medium text-dark-black mb-2">
              Sort By
            </label>
            <select
              value={filters.sortBy}
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              className="input-field"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Filters */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium text-dark-black">
            {totalProducts} products found
          </span>
          
          {filters.category && (
            <span className="inline-flex items-center px-3 py-1 bg-royal-green text-cream-white text-sm rounded-full">
              {filters.category}
              <button
                onClick={() => handleFilterChange('category', '')}
                className="ml-2 hover:text-gold-premium"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </span>
          )}
          
          {filters.search && (
            <span className="inline-flex items-center px-3 py-1 bg-gold-premium text-dark-black text-sm rounded-full">
              "{filters.search}"
              <button
                onClick={() => handleFilterChange('search', '')}
                className="ml-2 hover:text-royal-green"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </span>
          )}
          
          {(filters.category || filters.search) && (
            <button
              onClick={() => onFilterChange({ category: '', search: '', sortBy: 'name' })}
              className="text-sm text-royal-green hover:text-gold-premium font-medium"
            >
              Clear all filters
            </button>
          )}
        </div>
      </div>

      {/* Category Quick Filters */}
      <div className="flex overflow-x-auto pb-4 gap-3 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:justify-center sm:flex-wrap">
        <button
          onClick={() => handleFilterChange('category', '')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
            !filters.category
              ? 'bg-royal-green text-cream-white'
              : 'bg-white text-dark-black hover:bg-royal-green hover:text-cream-white border border-gray-200'
          }`}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleFilterChange('category', category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
              filters.category === category
                ? 'bg-royal-green text-cream-white'
                : 'bg-white text-dark-black hover:bg-royal-green hover:text-cream-white border border-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}