import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById, addReview } from '../slices/productSlice';
import { addToCart } from '../slices/cartSlice';
import { toast } from 'react-toastify';
import { Loader, ShoppingCart, Star, ArrowLeft } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { product, isLoading } = useSelector((state) => state.products);
  const { user } = useSelector((state) => state.auth);
  const [quantity, setQuantity] = useState(1);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  const handleAddToCart = () => {
    if (product.stock === 0) {
      toast.error('Out of stock');
      return;
    }

    if (quantity > product.stock) {
      toast.error(`Only ${product.stock} items available`);
      return;
    }

    dispatch(addToCart({ ...product, cartQuantity: quantity }));
    toast.success(`${product.name} added to cart`);
  };

  const handleAddReview = (e) => {
    e.preventDefault();

    if (!user) {
      toast.error('Please login to add a review');
      return;
    }

    if (!comment.trim()) {
      toast.error('Please add a comment');
      return;
    }

    dispatch(addReview({ id, review: { rating, comment } }));
    setComment('');
    setRating(5);
    toast.success('Review added successfully');
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <Loader className="animate-spin h-8 w-8 text-primary-600" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-bold mb-4">Product not found</h1>
        <button onClick={() => navigate('/products')} className="btn btn-primary">
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-primary-600 hover:text-primary-700 mb-6"
      >
        <ArrowLeft size={20} className="mr-2" />
        Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Product Image */}
        <div className="card">
          <div className="h-96 bg-gray-200 flex items-center justify-center rounded-lg">
            {product.images?.[0]?.url ? (
              <img
                src={product.images[0].url}
                alt={product.name}
                className="w-full h-full object-cover rounded-lg"
              />
            ) : (
              <span className="text-gray-400 text-xl">No Image</span>
            )}
          </div>

          {/* Thumbnail */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-2 mt-4">
              {product.images.map((img, idx) => (
                <img
                  key={idx}
                  src={img.url}
                  alt={`Thumbnail ${idx}`}
                  className="w-16 h-16 object-cover rounded cursor-pointer hover:opacity-75"
                />
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className={i < Math.round(product.averageRating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                />
              ))}
            </div>
            <span className="ml-2 text-gray-600">
              ({product.reviewCount} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="mb-6">
            <span className="text-4xl font-bold text-primary-600">₹{product.price}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <>
                <span className="text-2xl text-gray-400 line-through ml-4">
                  ₹{product.originalPrice}
                </span>
                <span className="ml-4 text-green-600 font-semibold">
                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-gray-600 leading-relaxed">{product.description}</p>
          </div>

          {/* Specification */}
          <div className="mb-6">
            <table className="w-full">
              <tbody>
                <tr className="border-b">
                  <td className="py-2 font-semibold">Category:</td>
                  <td className="py-2 text-gray-600 capitalize">{product.category}</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 font-semibold">Unit:</td>
                  <td className="py-2 text-gray-600">{product.unit}</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 font-semibold">Stock:</td>
                  <td className="py-2">
                    {product.stock > 0 ? (
                      <span className="text-green-600 font-semibold">
                        {product.stock} in stock
                      </span>
                    ) : (
                      <span className="text-red-600 font-semibold">Out of Stock</span>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Add to Cart */}
          {product.stock > 0 ? (
            <div className="mb-6 flex gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Quantity</label>
                <input
                  type="number"
                  min="1"
                  max={product.stock}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-20 input"
                />
              </div>

              <div className="flex-1">
                <label className="block text-sm font-medium mb-2">&nbsp;</label>
                <button
                  onClick={handleAddToCart}
                  className="w-full btn btn-primary flex items-center justify-center text-lg"
                >
                  <ShoppingCart size={24} className="mr-2" />
                  Add to Cart
                </button>
              </div>
            </div>
          ) : (
            <div className="mb-6 py-3 px-4 bg-red-100 text-red-700 rounded-lg font-semibold text-center">
              Out of Stock
            </div>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Reviews List */}
        <div className="lg:col-span-2">
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>

            {product.reviews && product.reviews.length > 0 ? (
              <div className="space-y-4">
                {product.reviews.map((review, idx) => (
                  <div key={idx} className="border-b pb-4">
                    <div className="flex items-center mb-2">
                      <span className="font-semibold">{review.user?.name || 'Anonymous'}</span>
                      <div className="ml-auto flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600">{review.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No reviews yet</p>
            )}
          </div>
        </div>

        {/* Add Review */}
        {user ? (
          <div className="card">
            <h3 className="text-lg font-bold mb-4">Add Your Review</h3>

            <form onSubmit={handleAddReview} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Rating</label>
                <select
                  value={rating}
                  onChange={(e) => setRating(parseInt(e.target.value))}
                  className="input"
                >
                  {[1, 2, 3, 4, 5].map((r) => (
                    <option key={r} value={r}>
                      {r} - {'★'.repeat(r)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Comment</label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your experience..."
                  rows="4"
                  className="input"
                />
              </div>

              <button type="submit" className="w-full btn btn-primary">
                Post Review
              </button>
            </form>
          </div>
        ) : (
          <div className="card text-center">
            <p className="text-gray-600 mb-4">Please login to add a review</p>
            <button
              onClick={() => navigate('/login')}
              className="btn btn-primary w-full"
            >
              Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;