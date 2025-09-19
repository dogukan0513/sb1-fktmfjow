import React, { useState } from 'react';
import { Search, Package, Truck, CheckCircle, Clock, MapPin } from 'lucide-react';

interface TrackOrderPageProps {
  onNavigate: (page: string) => void;
}

interface OrderStatus {
  status: string;
  date: string;
  time: string;
  location: string;
  description: string;
  completed: boolean;
}

export const TrackOrderPage: React.FC<TrackOrderPageProps> = ({ onNavigate }) => {
  const [orderNumber, setOrderNumber] = useState('');
  const [email, setEmail] = useState('');
  const [trackingResult, setTrackingResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Sample tracking data for demonstration
  const sampleTrackingData = {
    orderNumber: 'RVK-2024-001234',
    status: 'In Transit',
    estimatedDelivery: 'March 15, 2024',
    carrier: 'FedEx',
    trackingNumber: '1234567890123456',
    items: [
      { name: 'Meridian Silk Blazer', quantity: 1, size: 'M', color: 'Navy' },
      { name: 'Heritage Denim Jeans', quantity: 1, size: '32', color: 'Indigo' }
    ],
    timeline: [
      {
        status: 'Order Placed',
        date: 'March 10, 2024',
        time: '2:30 PM',
        location: 'Online',
        description: 'Your order has been received and is being processed',
        completed: true
      },
      {
        status: 'Order Confirmed',
        date: 'March 10, 2024',
        time: '3:15 PM',
        location: 'Fulfillment Center',
        description: 'Payment confirmed and order sent to warehouse',
        completed: true
      },
      {
        status: 'Packed',
        date: 'March 11, 2024',
        time: '10:45 AM',
        location: 'New York, NY',
        description: 'Items have been packed and prepared for shipment',
        completed: true
      },
      {
        status: 'Shipped',
        date: 'March 11, 2024',
        time: '4:20 PM',
        location: 'New York, NY',
        description: 'Package has been picked up by carrier',
        completed: true
      },
      {
        status: 'In Transit',
        date: 'March 12, 2024',
        time: '8:30 AM',
        location: 'Philadelphia, PA',
        description: 'Package is on its way to destination',
        completed: true
      },
      {
        status: 'Out for Delivery',
        date: 'March 15, 2024',
        time: 'Estimated',
        location: 'Your City',
        description: 'Package is out for delivery',
        completed: false
      },
      {
        status: 'Delivered',
        date: 'March 15, 2024',
        time: 'Estimated',
        location: 'Your Address',
        description: 'Package has been delivered',
        completed: false
      }
    ]
  };

  const handleTrackOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      if (orderNumber.toLowerCase().includes('rvk') || orderNumber.includes('1234')) {
        setTrackingResult(sampleTrackingData);
      } else {
        setTrackingResult({ error: 'Order not found' });
      }
      setIsLoading(false);
    }, 1500);
  };

  const getStatusIcon = (status: string, completed: boolean) => {
    if (completed) {
      return <CheckCircle className="text-green-600" size={24} />;
    }
    
    switch (status) {
      case 'Order Placed':
      case 'Order Confirmed':
        return <Package className="text-blue-600" size={24} />;
      case 'Packed':
      case 'Shipped':
        return <Package className="text-amber-600" size={24} />;
      case 'In Transit':
      case 'Out for Delivery':
        return <Truck className="text-purple-600" size={24} />;
      case 'Delivered':
        return <CheckCircle className="text-green-600" size={24} />;
      default:
        return <Clock className="text-slate-400" size={24} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Track Your Order</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Enter your order details below to get real-time updates on your shipment.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* Tracking Form */}
        <div className="bg-white p-8 rounded-lg shadow-sm mb-8">
          <form onSubmit={handleTrackOrder} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Order Number *
                </label>
                <input
                  type="text"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  placeholder="e.g., RVK-2024-001234"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  required
                />
                <p className="text-xs text-slate-500 mt-1">
                  Found in your order confirmation email
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  required
                />
                <p className="text-xs text-slate-500 mt-1">
                  Email used when placing the order
                </p>
              </div>
            </div>
            
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-amber-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-amber-700 disabled:bg-slate-400 transition-colors flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Tracking...
                </>
              ) : (
                <>
                  <Search size={20} />
                  Track Order
                </>
              )}
            </button>
          </form>
        </div>

        {/* Tracking Results */}
        {trackingResult && (
          <div className="space-y-8">
            {trackingResult.error ? (
              <div className="bg-red-50 border border-red-200 p-6 rounded-lg text-center">
                <div className="text-red-600 mb-4">
                  <Package size={48} className="mx-auto" />
                </div>
                <h3 className="text-lg font-semibold text-red-800 mb-2">Order Not Found</h3>
                <p className="text-red-600 mb-4">
                  We couldn't find an order with that number and email combination.
                </p>
                <p className="text-sm text-red-500">
                  Please check your order number and email address, or contact customer service for assistance.
                </p>
              </div>
            ) : (
              <>
                {/* Order Summary */}
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-800 mb-2">
                        Order {trackingResult.orderNumber}
                      </h2>
                      <div className="flex items-center gap-4 text-sm text-slate-600">
                        <span className="flex items-center gap-1">
                          <Package size={16} />
                          {trackingResult.carrier}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={16} />
                          Tracking: {trackingResult.trackingNumber}
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 md:mt-0">
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        trackingResult.status === 'Delivered' 
                          ? 'bg-green-100 text-green-800'
                          : trackingResult.status === 'In Transit'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {trackingResult.status}
                      </div>
                      <p className="text-sm text-slate-600 mt-1">
                        Est. delivery: {trackingResult.estimatedDelivery}
                      </p>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="border-t pt-4">
                    <h3 className="font-semibold mb-3">Items in this order:</h3>
                    <div className="space-y-2">
                      {trackingResult.items.map((item: any, index: number) => (
                        <div key={index} className="flex justify-between items-center text-sm">
                          <span>{item.name} - {item.size}, {item.color}</span>
                          <span className="text-slate-500">Qty: {item.quantity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tracking Timeline */}
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="text-xl font-bold text-slate-800 mb-6">Tracking Timeline</h3>
                  
                  <div className="space-y-6">
                    {trackingResult.timeline.map((event: OrderStatus, index: number) => (
                      <div key={index} className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          {getStatusIcon(event.status, event.completed)}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                            <h4 className={`font-semibold ${
                              event.completed ? 'text-slate-800' : 'text-slate-500'
                            }`}>
                              {event.status}
                            </h4>
                            <div className={`text-sm ${
                              event.completed ? 'text-slate-600' : 'text-slate-400'
                            }`}>
                              {event.date} at {event.time}
                            </div>
                          </div>
                          
                          <p className={`text-sm mt-1 ${
                            event.completed ? 'text-slate-600' : 'text-slate-400'
                          }`}>
                            {event.description}
                          </p>
                          
                          {event.location && (
                            <p className={`text-xs mt-1 ${
                              event.completed ? 'text-slate-500' : 'text-slate-400'
                            }`}>
                              📍 {event.location}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* Help Section */}
        <div className="mt-12 text-center">
          <div className="bg-white p-8 rounded-lg shadow-sm">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Need Help?</h2>
            <p className="text-slate-600 mb-6">
              If you have questions about your order or need assistance with tracking, we're here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => onNavigate('contact-us')}
                className="bg-amber-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-amber-700 transition-colors"
              >
                Contact Support
              </button>
              <button 
                onClick={() => onNavigate('faq')}
                className="bg-slate-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-700 transition-colors"
              >
                View FAQ
              </button>
            </div>
          </div>
        </div>

        {/* Demo Notice */}
        <div className="mt-8 bg-blue-50 border border-blue-200 p-4 rounded-lg">
          <p className="text-blue-800 text-sm text-center">
            <strong>Demo:</strong> Try tracking with order number "RVK-2024-001234" or any number containing "1234" to see sample tracking data.
          </p>
        </div>
      </div>
    </div>
  );
};