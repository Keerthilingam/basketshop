import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart } from '../slices/cartSlice';
import { ShoppingCart, Trash2, Plus, Minus } from 'lucide-react';

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cartItems } = useSelector((state) => state.cart);

  const itemsPrice = cartItems.reduce((sum, item) => sum + item.price * item.cartQuantity, 0);
  const taxPrice = Math.round((itemsPrice * 0.1) * 100) / 100; // 10% tax
  const shippingPrice = itemsPrice > 500 ? 0 : 50; // Free shipping > 500
  const totalPrice = itemsPrice + taxPrice + shippingPrice;

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleQuantityChange = (id, quantity) => {
    dispatch(updateQuantity({ id, quantity }));
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty');
      return;
    }
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-16">
        <ShoppingCart size={48} className="mx-auto text-gray-400 mb-4" />
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-8">Add some products to get started</p>
        <Link to="/products" className="btn btn-primary">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Cart Items */}
      <div className="lg:col-span-2">
        <div className="card">
          <h1 className="text-2xl font-bold mb-6">Shopping Cart ({cartItems.length})</h1>

          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item._id} className="flex gap-4 pb-4 border-b">
                {/* Product Image */}
                <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0">
                  {item.images?.[0]?.url ? (
                    <img
                      src={item.images[0].url}
                      alt={item.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      No Image
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="flex-1">
                  <Link to={`/products/${item._id}`} className="hover:text-primary-600">
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                  </Link>
                  <p className="text-sm text-gray-600">
                    ₹{item.price} x {item.unit}
                  </p>

                  {/* Quantity Control */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => handleQuantityChange(item._id, item.cartQuantity - 1)}
                      className="p-1 hover:bg-gray-100 rounded"
                      disabled={item.cartQuantity <= 1}
                    >
                      <Minus size={16} />
                    </button>

                    <input
                      type="number"
                      min="1"
                      max={item.stock}
                      value={item.cartQuantity}
                      onChange={(e) => handleQuantityChange(item._id, parseInt(e.target.value))}
                      className="w-12 text-center input py-1"
                    />

                    <button
                      onClick={() => handleQuantityChange(item._id, item.cartQuantity + 1)}
                      className="p-1 hover:bg-gray-100 rounded"
                      disabled={item.cartQuantity >= item.stock}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                {/* Price and Remove */}
                <div className="flex flex-col items-end justify-between">
                  <span className="font-bold text-lg">₹{(item.price * item.cartQuantity).toFixed(2)}</span>
                  <button
                    onClick={() => handleRemove(item._id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t">
            <button
              onClick={() => navigate('/products')}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>

      {/* Order Summary */}
      <div className="lg:col-span-1">
        <div className="card sticky top-20">
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

          <div className="space-y-4 mb-6">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-semibold">₹{itemsPrice.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">Tax (10%)</span>
              <span className="font-semibold">₹{taxPrice.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">
                Shipping
                {shippingPrice === 0 && <span className="text-green-600 ml-1">(Free)</span>}
              </span>
              <span className="font-semibold">₹{shippingPrice.toFixed(2)}</span>
            </div>
          </div>

          <div className="border-t pt-4 mb-6">
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-primary-600">₹{totalPrice.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={handleCheckout}
            className="w-full btn btn-primary mb-3 text-lg"
          >
            Proceed to Checkout
          </button>

          <button
            onClick={() => dispatch(clearCart())}
            className="w-full py-2 text-center border border-red-600 text-red-600 rounded-lg hover:bg-red-50 font-medium"
          >
            Clear Cart
          </button>

          {/* Pricing Info */}
          <div className="mt-6 p-3 bg-green-50 text-green-700 text-sm rounded-lg">
            Free shipping on orders above ₹500!
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;