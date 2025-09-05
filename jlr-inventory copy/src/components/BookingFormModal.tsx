
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

interface EquipmentItem {
  id: number;
  name: string;
  category: string;
  available: number;
  total: number;
  location: string;
  models: string[];
}

interface BookingFormData {
  name: string;
  cdsid: string;
  email: string;
  department: string;
  expectedReturnDate: string;
  quantityNeeded: number;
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

interface BookingFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: EquipmentItem | null;
  cartItems?: CartItem[];
  onSubmit: (data: BookingFormData) => void;
}

const departments = ['Service', 'Parts', 'Sales', 'Admin'];

const BookingFormModal: React.FC<BookingFormModalProps> = ({ 
  isOpen, 
  onClose, 
  item, 
  cartItems = [],
  onSubmit 
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue
  } = useForm<BookingFormData>({
    defaultValues: {
      quantityNeeded: 1
    }
  });

  // Demo data for auto-fill
  const demoData = {
    name: 'John Smith',
    cdsid: 'EMP001',
    email: 'john.smith@jlr.com',
    department: 'Service',
    expectedReturnDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    quantityNeeded: 1
  };

  const handleDoubleClick = () => {
    Object.entries(demoData).forEach(([key, value]) => {
      setValue(key as keyof BookingFormData, value);
    });
  };

  // const quantityNeeded = watch('quantityNeeded');

  const handleFormSubmit = async (data: BookingFormData) => {
    // For cart-based booking, we don't need a single item
    if (!item && cartItems.length === 0) {
      alert('No items to request.');
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    onSubmit(data);
    
    setIsSubmitting(false);
    setShowSuccess(true);
    
    // Reset form and close modal after success
    setTimeout(() => {
      reset();
      setShowSuccess(false);
      onClose();
    }, 2000);
  };

  const handleClose = () => {
    if (!isSubmitting) {
      reset();
      setShowSuccess(false);
      onClose();
    }
  };

  if (!isOpen) return null;

  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg p-8 w-full max-w-md text-center">
          <div className="text-green-500 text-6xl mb-4">✓</div>
          <h2 className="text-2xl font-bold text-green-800 mb-2">Request Submitted!</h2>
          <p className="text-gray-600">Your equipment request has been submitted successfully.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-green-800">Request Equipment</h2>
          <button 
            onClick={handleClose}
            disabled={isSubmitting}
            className="text-gray-500 hover:text-gray-700 text-2xl disabled:opacity-50"
          >
            ×
          </button>
        </div>

        {/* Cart Items Info */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          {cartItems.length > 0 ? (
            <>
              <h3 className="font-semibold text-green-800 mb-3">Items in your cart:</h3>
              <div className="space-y-2">
                {cartItems.map(cartItem => (
                  <div key={cartItem.id} className="flex justify-between items-center">
                    <div>
                      <span className="font-medium">{cartItem.name}</span>
                      <span className="text-sm text-gray-600 ml-2">({cartItem.location})</span>
                    </div>
                    <span className="text-sm font-medium">Qty: {cartItem.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-gray-200">
                <p className="text-sm font-medium text-green-800">
                  Total items: {cartItems.reduce((total, item) => total + item.quantity, 0)}
                </p>
              </div>
            </>
          ) : item ? (
            <>
              <h3 className="font-semibold text-green-800 mb-2">{item.name}</h3>
              <p className="text-sm text-gray-600 mb-1">{item.category} • {item.location}</p>
              <p className="text-sm text-gray-600">Available: {item.available} units</p>
            </>
          ) : (
            <p className="text-gray-500">No items selected</p>
          )}
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4" onDoubleClick={handleDoubleClick}>
          <div className="text-xs text-gray-500 text-center mb-4 p-2 bg-blue-50 rounded">
            💡 Demo Tip: Double-click anywhere in the form to auto-fill with sample data
          </div>
          
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name *
            </label>
            <input
              {...register('name', { required: 'Name is required' })}
              type="text"
              className="jlr-input"
              placeholder="Enter your full name"
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* CDSID */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              CDSID *
            </label>
            <input
              {...register('cdsid', { 
                required: 'CDSID is required',
                pattern: {
                  value: /^[A-Z]{2,3}\d{3,4}$/,
                  message: 'Please enter a valid CDSID format (e.g., EMP001)'
                }
              })}
              type="text"
              className="jlr-input"
              placeholder="e.g., EMP001"
            />
            {errors.cdsid && (
              <p className="text-red-500 text-xs mt-1">{errors.cdsid.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email *
            </label>
            <input
              {...register('email', { 
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Please enter a valid email address'
                }
              })}
              type="email"
              className="jlr-input"
              placeholder="your.email@jlr.com"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Department */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Department *
            </label>
            <select
              {...register('department', { required: 'Department is required' })}
              className="jlr-input"
            >
              <option value="">Select Department</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            {errors.department && (
              <p className="text-red-500 text-xs mt-1">{errors.department.message}</p>
            )}
          </div>

          {/* Expected Return Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Expected Return Date *
            </label>
            <input
              {...register('expectedReturnDate', { 
                required: 'Return date is required',
                validate: (value) => {
                  const selectedDate = new Date(value);
                  const tomorrow = new Date();
                  tomorrow.setDate(tomorrow.getDate() + 1);
                  return selectedDate >= tomorrow || 'Return date must be at least tomorrow'
                }
              })}
              type="date"
              min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
              className="jlr-input"
            />
            {errors.expectedReturnDate && (
              <p className="text-red-500 text-xs mt-1">{errors.expectedReturnDate.message}</p>
            )}
          </div>

          {/* Quantity Needed */}
          {/* Quantity - Only show for single item requests */}
          {item && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Quantity Needed *
              </label>
              <input
                {...register('quantityNeeded', { 
                  required: 'Quantity is required',
                  min: { value: 1, message: 'Quantity must be at least 1' },
                  max: { 
                    value: item.available, 
                    message: `Quantity cannot exceed available units (${item.available})` 
                  }
                })}
                type="number"
                min="1"
                max={item.available}
                className="jlr-input"
              />
              {errors.quantityNeeded && (
                <p className="text-red-500 text-xs mt-1">{errors.quantityNeeded.message}</p>
              )}
              <p className="text-xs text-gray-500 mt-1">
                Maximum available: {item.available} units
              </p>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              className="flex-1 py-2 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 jlr-button-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Submitting...
                </div>
              ) : (
                'Submit Request'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingFormModal;
