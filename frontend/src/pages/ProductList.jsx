import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../slices/productSlice';
import { addToCart } from '../slices/cartSlice';
import { toast } from 'react-toastify';
import { Loader, Search, Filter } from 'lucide-react';

const ProductList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || 'all',
    search: searchParams.get('search') || '',
    page: parseInt(searchParams.get('page')) || 1,
    limit: 12,
  });

  const dispatch = useDispatch();
  const { products, isLoading, total, pages, currentPage } = useSelector(
    (state) => state.products
  );

  const categories = [
    'all',
    'fruits',
    'vegetables',
    'dairy',
    'bakery',
    'beverages',
    'snacks',
    'household',
    'personal-care',
  ];

  useEffect(() => {
    const params = {
      ...(filters.category !== 'all' && { category: filters.category }),
      ...(filters.search && { search: filters.search }),
      page: filters.page,
      limit: filters.limit,
    };
    dispatch(fetchProducts(params));
  }, [dispatch, filters]);

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters({ ...filters, search: e.target.value, page: 1 });
  };

  const handleCategoryChange = (category) => {
    setFilters({ ...filters, category, page: 1 });
  };

  const handleAddToCart = (product) => {
    if (product.stock === 0) {
      toast.error('Out of stock');
      return;
    }

    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart`);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setFilters({ ...filters, page: currentPage - 1 });
    }
  };

  const handleNextPage = () => {
    if (currentPage < pages) {
      setFilters({ ...filters, page: currentPage + 1 });
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <Loader className="animate-spin h-8 w-8 text-primary-600" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Sidebar Filters */}
      <div className="lg:col-span-1">
        <div className="card sticky top-20">
          <h2 className="text-lg font-semibold mb-4 flex items-center">
            <Filter size={20} className="mr-2" /> Filters
          </h2>

          {/* Search */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Search</label>
            <input
              type="text"
              value={filters.search}
              onChange={handleSearch}
              placeholder="Search products..."
              className="input"
            />
          </div>

          {/* Categories */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-3">Category</label>
            <div className="space-y-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`w-full text-left px-3 py-2 rounded-lg capitalize transition-colors ${
                    filters.category === cat
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="lg:col-span-3">
        <div className="mb-4">
          <h1 className="text-3xl font-bold mb-2">Products</h1>
          <p className="text-gray-600">
            Showing {products.length} of {total} products
          </p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-16">
            <Search size={48} className="mx-auto text-gray-400 mb-4" />
            <h2 className="text-xl font-semibold mb-2">No products found</h2>
            <p className="text-gray-600">Try adjusting your filters</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {products.map((product) => (
                <div key={product._id} className="card overflow-hidden hover:shadow-lg transition-shadow">
                  {/* Product Image */}
                  <div className="h-48 bg-gradient-to-br from-emerald-100 to-green-200 flex items-center justify-center overflow-hidden">
                    {product.images?.[0]?.url ? (
                      <img
                        src={product.images[0].url}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-center">
                        <div className="text-4xl mb-2">🛒</div>
                        <p className="text-gray-700 font-medium">{product.name}</p>
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <Link to={`/products/${product._id}`} className="block mb-2">
                      <h3 className="font-semibold text-gray-900 hover:text-primary-600 line-clamp-2">
                        {product.name}
                      </h3>
                    </Link>

                    {/* Rating */}
                    {product.averageRating > 0 && (
                      <div className="flex items-center mb-2">
                        <span className="text-sm text-yellow-500">
                          ★ {product.averageRating.toFixed(1)}
                        </span>
                        <span className="text-sm text-gray-500 ml-1">
                          ({product.reviewCount})
                        </span>
                      </div>
                    )}

                    {/* Price */}
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-2xl font-bold text-primary-600">
                          ₹{product.price}
                        </span>
                        {product.originalPrice && product.originalPrice > product.price && (
                          <span className="text-sm text-gray-400 line-through ml-2">
                            ₹{product.originalPrice}
                          </span>
                        )}
                      </div>
                      <span className="text-sm text-gray-600">{product.unit}</span>
                    </div>

                    {/* Stock Status */}
                    {product.stock === 0 ? (
                      <div className="text-center py-2 bg-red-100 text-red-700 rounded mb-3 text-sm font-medium">
                        Out of Stock
                      </div>
                    ) : (
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="w-full btn btn-primary mb-3"
                      >
                        Add to Cart
                      </button>
                    )}

                    <Link
                      to={`/products/${product._id}`}
                      className="w-full btn btn-secondary text-center"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {pages > 1 && (
              <div className="flex justify-center items-center gap-4 mb-8">
                <button
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                  className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>

                <div className="flex items-center gap-2">
                  {Array.from({ length: pages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setFilters({ ...filters, page })}
                      className={`w-10 h-10 rounded-lg transition-colors ${
                        currentPage === page
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-200 hover:bg-gray-300'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleNextPage}
                  disabled={currentPage === pages}
                  className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ProductList;