import React, { useState, useEffect } from 'react';
import { equipment, categories } from '../data/mockData';
import ItemGrid from '../components/ItemGrid';
import BookingFormModal from '../components/BookingFormModal';
import Toast from '../components/Toast';

interface EquipmentItem {
  id: number;
  name: string;
  category: string;
  available: number;
  total: number;
  location: string;
  models: string[];
  manager: {
    name: string;
    cdsid: string;
  };
}

interface CartItem {
  id: number;
  name: string;
  quantity: number;
  location: string;
  maxAvailable: number;
  manager: {
    name: string;
    cdsid: string;
  };
}

interface BookingRequest {
  id: string;
  userId: string;
  items: CartItem[];
  personalInfo: {
    name: string;
    cdsid: string;
    email: string;
    department: string;
  };
  expectedReturnDate: string;
  status: 'pending';
  submittedAt: string;
}

const EmployeePortal: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [filteredItems, setFilteredItems] = useState<EquipmentItem[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info'; isVisible: boolean }>({
    message: '',
    type: 'info',
    isVisible: false
  });

  // Filter items when location or category changes
  useEffect(() => {
    if (selectedLocation) {
      setIsLoading(true);
      
      // Simulate loading delay
      setTimeout(() => {
        const filtered = equipment.filter(item => {
          const locationMatch = item.location === selectedLocation;
          const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(item.category);
          return locationMatch && categoryMatch;
        });
        
        setFilteredItems(filtered);
        setIsLoading(false);
      }, 300);
    } else {
      setFilteredItems([]);
    }
  }, [selectedLocation, selectedCategories]);

  const handleLocationChange = (location: string) => {
    setSelectedLocation(location);
    setSelectedCategories([]); // Reset categories when location changes
  };

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type, isVisible: true });
  };

  const handleManagerClick = async (managerCdsid: string) => {
    try {
      await navigator.clipboard.writeText(managerCdsid);
      showToast(`Manager CDSID copied: ${managerCdsid}`, 'success');
    } catch (err) {
      showToast('Failed to copy CDSID', 'error');
    }
  };

  // Cart management functions
  const addToCart = (item: EquipmentItem, quantity: number) => {
    const cartItem: CartItem = {
      id: item.id,
      name: item.name,
      quantity: quantity,
      location: item.location,
      maxAvailable: item.available,
      manager: item.manager
    };

    setCartItems(prev => {
      const existingItem = prev.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: Math.min(cartItem.quantity + quantity, item.available) }
            : cartItem
        );
      } else {
        return [...prev, cartItem];
      }
    });

    showToast(`Added ${quantity}x ${item.name} to cart`, 'success');
  };

  const removeFromCart = (itemId: number) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
  };

  const updateCartQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
    } else {
      setCartItems(prev => prev.map(item =>
        item.id === itemId
          ? { ...item, quantity: Math.min(newQuantity, item.maxAvailable) }
          : item
      ));
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const isItemInCart = (itemId: number) => {
    return cartItems.some(item => item.id === itemId);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      showToast('Your cart is empty', 'error');
      return;
    }
    setShowBookingForm(true);
  };

  const handleCloseBookingForm = () => {
    setShowBookingForm(false);
  };

  const handleSubmitBooking = (personalInfo: any) => {
    const bookingRequest: BookingRequest = {
      id: `REQ_${Date.now()}`,
      userId: `USER_${Date.now()}`,
      items: cartItems,
      personalInfo: {
        name: personalInfo.name,
        cdsid: personalInfo.cdsid,
        email: personalInfo.email,
        department: personalInfo.department
      },
      expectedReturnDate: personalInfo.expectedReturnDate,
      status: 'pending',
      submittedAt: new Date().toISOString()
    };

    // Store in localStorage
    const existingRequests = JSON.parse(localStorage.getItem('pendingRequests') || '[]');
    const updatedRequests = [...existingRequests, bookingRequest];
    localStorage.setItem('pendingRequests', JSON.stringify(updatedRequests));

    // Clear cart and close form
    clearCart();
    setShowBookingForm(false);
    showToast('Booking request submitted successfully!', 'success');
  };

  return (
    <div className="relative">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-green-800 mb-8">Reserve Equipment</h1>
        
        {/* Location Cards */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-700 mb-3">Select your location:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
            <LocationCard
              location="New Bund"
              isSelected={selectedLocation === 'New Bund'}
              onClick={() => handleLocationChange('New Bund')}
            />
            <LocationCard
              location="RDC"
              isSelected={selectedLocation === 'RDC'}
              onClick={() => handleLocationChange('RDC')}
            />
          </div>
        </div>

        {/* Category Tags - Only show when location is selected */}
        {selectedLocation && (
          <div className="mb-6">
            <h3 className="text-lg font-medium text-gray-700 mb-3">Filter by Category:</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => handleCategoryToggle(category)}
                  className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors duration-200 ${
                    selectedCategories.includes(category)
                      ? 'bg-green-800 text-white border-green-800'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-green-500'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            {selectedCategories.length > 0 && (
              <div className="mt-2 text-sm text-gray-600">
                Showing: {selectedCategories.join(', ')}
              </div>
            )}
          </div>
        )}

        {/* Item Grid - Only show when location is selected */}
        {selectedLocation && (
          <div className="pr-80">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Available Equipment
              {selectedCategories.length > 0 && ` - ${selectedCategories.join(', ')}`}
            </h2>
            
            {isLoading ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
                <span className="ml-3 text-gray-600">Loading equipment...</span>
              </div>
            ) : (
              <ItemGrid
                items={filteredItems}
                onAddToCart={addToCart}
                onManagerClick={handleManagerClick}
                isItemInCart={isItemInCart}
              />
            )}
          </div>
        )}

        {/* Booking Form Modal */}
        <BookingFormModal
          isOpen={showBookingForm}
          onClose={handleCloseBookingForm}
          item={null}
          cartItems={cartItems}
          onSubmit={handleSubmitBooking}
        />

        {/* Toast Notifications */}
        <Toast
          message={toast.message}
          type={toast.type}
          isVisible={toast.isVisible}
          onClose={() => setToast(prev => ({ ...prev, isVisible: false }))}
        />
      </div>

      {/* Cart Sidebar - Always Visible */}
      <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl border-l border-gray-200 overflow-y-auto z-30">
        <div className="p-6">
          {/* Header */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800">
              Your Cart ({getTotalItems()})
            </h3>
          </div>

          {/* Cart Items */}
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 text-4xl mb-4">🛒</div>
              <p className="text-gray-500">Your cart is empty</p>
              <p className="text-gray-400 text-sm mt-2">Add items from the equipment list</p>
            </div>
          ) : (
            <div className="space-y-4 mb-6">
              {cartItems.map(item => (
                <div key={item.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-gray-800">{item.name}</h4>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3">
                    Location: {item.location} • Available: {item.maxAvailable}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        disabled={item.quantity >= item.maxAvailable}
                        className="w-8 h-8 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-sm text-gray-600">Max: {item.maxAvailable}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Checkout Button */}
          {cartItems.length > 0 && (
            <button
              onClick={handleCheckout}
              className="w-full bg-green-800 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Checkout ({getTotalItems()} items)
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// Location Card Component
interface LocationCardProps {
  location: string;
  isSelected: boolean;
  onClick: () => void;
}

const LocationCard: React.FC<LocationCardProps> = ({ location, isSelected, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`p-6 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:shadow-md ${
        isSelected
          ? 'border-green-800 bg-green-50'
          : 'border-gray-300 bg-white hover:border-green-500'
      }`}
    >
      <div className="text-center">
        <div className="text-3xl mb-2">🏢</div>
        <h4 className={`text-lg font-semibold ${isSelected ? 'text-green-800' : 'text-gray-800'}`}>
          {location}
        </h4>
        <p className="text-sm text-gray-600">Click to select location</p>
      </div>
    </div>
  );
};


export default EmployeePortal;