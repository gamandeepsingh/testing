import { useEffect, useState } from 'react';
import { ShoppingBag, Search, User, Heart, Star } from 'lucide-react';

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

function App() {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products/1')
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching product:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-gray-900 border-t-transparent"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="text-lg text-gray-600">Failed to load product</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <h1 className="text-xl font-semibold text-gray-900">Store</h1>
              <nav className="hidden md:flex space-x-6">
                <a href="#" className="text-sm text-gray-700 hover:text-gray-900">Home</a>
                <a href="#" className="text-sm text-gray-700 hover:text-gray-900">Catalog</a>
                <a href="#" className="text-sm text-gray-700 hover:text-gray-900">About</a>
                <a href="#" className="text-sm text-gray-700 hover:text-gray-900">Contact</a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-700 hover:text-gray-900">
                <Search className="w-5 h-5" />
              </button>
              <button className="text-gray-700 hover:text-gray-900">
                <User className="w-5 h-5" />
              </button>
              <button className="text-gray-700 hover:text-gray-900 relative">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 bg-gray-900 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">0</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Breadcrumb - Responsive */}
      <div className="">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <nav className="flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm overflow-x-auto scrollbar-hide">
            {/* Home Link - Always visible */}
            <a href="#" className="text-gray-600 hover:text-gray-900 whitespace-nowrap flex-shrink-0 flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span className="hidden sm:inline">Home</span>
            </a>
            
            {/* Separator */}
            <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            
            {/* Category - Hidden on extra small screens */}
            <a href="#" className="text-gray-600 hover:text-gray-900 whitespace-nowrap flex-shrink-0 hidden xs:inline capitalize">
              {product.category}
            </a>
            
            {/* Separator - Hidden on extra small screens */}
            <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 flex-shrink-0 hidden xs:inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            
            {/* Product Title - Truncated on small screens */}
            <span className="text-gray-900 font-medium flex-shrink-0">
              <span className="hidden sm:inline">
                {product.title.length > 50 ? product.title.substring(0, 50) + '...' : product.title}
              </span>
              <span className="inline sm:hidden">
                {product.title.length > 25 ? product.title.substring(0, 25) + '...' : product.title}
              </span>
            </span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg overflow-hidden aspect-square flex items-center justify-center p-12">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-medium text-gray-900 mb-2">{product.title}</h1>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(product.rating.rate) ? 'fill-gray-900 text-gray-900' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">{product.rating.count} reviews</span>
              </div>
            </div>

            <div className="border-t border-b border-gray-200 py-6">
              <p className="text-3xl font-medium text-gray-900">${product.price}</p>
            </div>

            <div>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>

            {/* Quantity Selector */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <label className="text-sm font-medium text-gray-900">Quantity</label>
                <div className="flex items-center border border-gray-300 rounded">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-gray-700 hover:bg-gray-50"
                  >
                    -
                  </button>
                  <span className="px-6 py-2 border-l border-r border-gray-300">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 text-gray-700 hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button className="w-full bg-gray-900 text-white py-4 px-6 rounded hover:bg-gray-800 transition-colors font-medium">
                  Add to cart
                </button>
                <button className="w-full border border-gray-900 text-gray-900 py-4 px-6 rounded hover:bg-gray-50 transition-colors font-medium">
                  Buy it now
                </button>
              </div>

              <button className="flex items-center justify-center space-x-2 text-gray-700 hover:text-gray-900 w-full py-2">
                <Heart className="w-5 h-5" />
                <span className="text-sm">Add to wishlist</span>
              </button>
            </div>

            {/* Product Details */}
            <div className="border-t border-gray-200 pt-6 space-y-4">
              <details className="group">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-sm font-medium text-gray-900">Shipping & Returns</span>
                  <span className="transition group-open:rotate-180">
                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </span>
                </summary>
                <div className="mt-3 text-sm text-gray-600 leading-relaxed">
                  <p>Free shipping on orders over $50. Returns accepted within 30 days of purchase. Items must be in original condition with tags attached.</p>
                </div>
              </details>

              <details className="group">
                <summary className="flex items-center justify-between cursor-pointer list-none border-t border-gray-200 pt-4">
                  <span className="text-sm font-medium text-gray-900">Product Details</span>
                  <span className="transition group-open:rotate-180">
                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </span>
                </summary>
                <div className="mt-3 text-sm text-gray-600 leading-relaxed">
                  <p>Category: {product.category}</p>
                  <p className="mt-2">High-quality materials and craftsmanship ensure long-lasting durability and satisfaction.</p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Shop</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">All Products</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">New Arrivals</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">Best Sellers</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">Sale</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Customer Service</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">Contact Us</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">Shipping Info</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">Returns</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">About Us</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">Careers</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">Privacy Policy</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">Terms of Service</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Newsletter</h3>
              <p className="text-sm text-gray-600 mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
                <button className="bg-gray-900 text-white px-4 py-2 rounded text-sm hover:bg-gray-800 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-center">
            <p className="text-sm text-gray-600">© {new Date().getFullYear()} Store. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
