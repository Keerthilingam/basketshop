import { Link } from 'react-router-dom';
import { ShoppingBag, Truck, Shield, Clock } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: <Truck className="h-8 w-8 text-primary-600" />,
      title: 'Fast Delivery',
      description: 'Get your groceries delivered within 30 minutes'
    },
    {
      icon: <Shield className="h-8 w-8 text-primary-600" />,
      title: 'Quality Assured',
      description: 'Fresh and high-quality products guaranteed'
    },
    {
      icon: <Clock className="h-8 w-8 text-primary-600" />,
      title: '24/7 Service',
      description: 'Order anytime, anywhere with our app'
    },
    {
      icon: <ShoppingBag className="h-8 w-8 text-primary-600" />,
      title: 'Wide Selection',
      description: 'Thousands of products from trusted brands'
    }
  ];

  const categories = [
    { name: 'Fruits', image: '/api/placeholder/200/150', link: '/products?category=fruits' },
    { name: 'Vegetables', image: '/api/placeholder/200/150', link: '/products?category=vegetables' },
    { name: 'Dairy', image: '/api/placeholder/200/150', link: '/products?category=dairy' },
    { name: 'Bakery', image: '/api/placeholder/200/150', link: '/products?category=bakery' }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg p-8 md:p-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Fresh Groceries
            <span className="text-primary-600"> Delivered Fast</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Order from thousands of products and get them delivered to your doorstep
            in under 30 minutes. Quality guaranteed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products" className="btn btn-primary text-lg px-8 py-3">
              Shop Now
            </Link>
            <Link to="/register" className="btn btn-secondary text-lg px-8 py-3">
              Join Us
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose BasketShop?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={category.link}
              className="group"
            >
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="h-32 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">Image</span>
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                    {category.name}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 text-white rounded-lg p-8 md:p-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to Start Shopping?
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Join thousands of satisfied customers and experience the future of grocery shopping.
        </p>
        <Link to="/register" className="btn bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-3">
          Get Started Today
        </Link>
      </section>
    </div>
  );
};

export default Home;