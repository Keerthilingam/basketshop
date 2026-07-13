import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createOrder } from '../slices/orderSlice';
import { setShippingAddress, setPaymentMethod, clearCart } from '../slices/cartSlice';
import { toast } from 'react-toastify';
import { Loader, MapPin, CreditCard } from 'lucide-react';

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);
  const { cartItems, shippingAddress, paymentMethod } = useSelector((state) => state.cart);
  const { isLoading, order } = useSelector((state) => state.orders);

  const [formData, setFormData] = useState(
    shippingAddress || {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'India',
    }
  );

  const [selectedPayment, setSelectedPayment] = useState(paymentMethod || 'cod');

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
    if (cartItems.length === 0) {
      navigate('/cart');
    }
  }, [user, cartItems, navigate]);

  useEffect(() => {
    if (order && order._id) {
      toast.success('Order placed successfully!');
      dispatch(clearCart());
      navigate(`/orders/${order._id}`);
    }
  }, [order, navigate, dispatch]);

  const onChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.street || !formData.city || !formData.state || !formData.zipCode) {
      toast.error('Please fill all address fields');
      return;
    }

    dispatch(setShippingAddress(formData));
    dispatch(setPaymentMethod(selectedPayment));

    // Prepare order items
    const orderItems = cartItems.map((item) => ({
      product: item._id,
      name: item.name,
      image: item.images?.[0]?.url || '',
      price: item.price,
      quantity: item.cartQuantity,
      unit: item.unit,
    }));

    // Create order
    const orderData = {
      orderItems,
      shippingAddress: formData,
      paymentMethod: selectedPayment,
    };

    dispatch(createOrder(orderData));
  };

  if (!user) {
    return null;
  }

  const itemsPrice = cartItems.reduce((sum, item) => sum + item.price * item.cartQuantity, 0);
  const taxPrice = Math.round((itemsPrice * 0.1) * 100) / 100;
  const shippingPrice = itemsPrice > 500 ? 0 : 50;
  const totalPrice = itemsPrice + taxPrice + shippingPrice;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Checkout Form */}
      <div className="lg:col-span-2 space-y-6">
        {/* Shipping Address */}
        <div className="card">
          <h2 className="text-2xl font-bold mb-4 flex items-center">
            <MapPin size={24} className="mr-2" /> Shipping Address
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Street Address</label>
                <input
                  type="text"
                  name="street"
                  value={formData.street}
                  onChange={onChange}
                  placeholder="123 Main Street"
                  className="input"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={onChange}
                  placeholder="New York"
                  className="input"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">State/Province</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={onChange}
                  placeholder="NY"
                  className="input"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Zip Code</label>
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={onChange}
                  placeholder="10001"
                  className="input"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Country</label>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={onChange}
                className="input"
              />
            </div>

            {/* Payment Method */}
            <div className="mt-8 pt-8 border-t">
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <CreditCard size={24} className="mr-2" /> Payment Method
              </h2>

              <div className="space-y-3">
                <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={selectedPayment === 'cod'}
                    onChange={(e) => setSelectedPayment(e.target.value)}
                    className="mr-3"
                  />
                  <div>
                    <h3 className="font-semibold">Cash on Delivery</h3>
                    <p className="text-sm text-gray-600">Pay when you receive your order</p>
                  </div>
                </label>

                <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 opacity-50">
                  <input
                    type="radio"
                    name="payment"
                    value="razorpay"
                    disabled
                    className="mr-3"
                  />
                  <div>
                    <h3 className="font-semibold">Razorpay (Coming Soon)</h3>
                    <p className="text-sm text-gray-600">Pay securely with card or UPI</p>
                  </div>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn btn-primary text-lg mt-8"
            >
              {isLoading ? (
                <>
                  <Loader className="animate-spin inline mr-2" size={20} />
                  Placing Order...
                </>
              ) : (
                'Place Order'
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Order Summary */}
      <div className="lg:col-span-1">
        <div className="card sticky top-20">
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

          {/* Cart Items */}
          <div className="space-y-2 mb-6 max-h-64 overflow-y-auto">
            {cartItems.map((item) => (
              <div key={item._id} className="flex justify-between text-sm">
                <span>{item.name} x {item.cartQuantity}</span>
                <span className="font-semibold">₹{(item.price * item.cartQuantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="border-t pt-4 space-y-3 mb-6">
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

            <div className="border-t pt-3 flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-primary-600">₹{totalPrice.toFixed(2)}</span>
            </div>
          </div>

          {/* Info Box */}
          <div className="bg-blue-50 text-blue-700 p-3 rounded-lg text-sm">
            <p className="font-semibold mb-1">✓ Secure Checkout</p>
            <p>Your information is safe and secure</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;