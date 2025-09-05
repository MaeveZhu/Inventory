import React, { useState } from 'react';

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

interface ItemGridProps {
  items: EquipmentItem[];
  onAddToCart: (item: EquipmentItem, quantity: number) => void;
  onManagerClick?: (managerCdsid: string) => void;
  isItemInCart: (itemId: number) => boolean;
}

const ItemGrid: React.FC<ItemGridProps> = ({ items, onAddToCart, onManagerClick, isItemInCart }) => {
  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">🔧</div>
        <p className="text-gray-500 text-lg">No equipment found for the selected filters.</p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
      {items.map(item => (
        <ItemCard 
          key={item.id} 
          item={item} 
          onAddToCart={onAddToCart}
          onManagerClick={onManagerClick}
          isItemInCart={isItemInCart}
        />
      ))}
    </div>
  );
};

interface ItemCardProps {
  item: EquipmentItem;
  onAddToCart: (item: EquipmentItem, quantity: number) => void;
  onManagerClick?: (managerCdsid: string) => void;
  isItemInCart: (itemId: number) => boolean;
}

const ItemCard: React.FC<ItemCardProps> = ({ item, onAddToCart, onManagerClick, isItemInCart }) => {
  const [quantity, setQuantity] = useState(1);
  const inCart = isItemInCart(item.id);
  
  const handleAddToCart = () => {
    onAddToCart(item, quantity);
  };

  return (
    <div className="jlr-card p-6 hover:shadow-lg transition-shadow duration-200">
      {/* Placeholder Image */}
      <div className="bg-gradient-to-br from-green-100 to-green-200 h-32 rounded-lg flex items-center justify-center mb-4">
        <span className="text-4xl">🔧</span>
      </div>
      
      {/* Item Info */}
      <div className="mb-4">
        <h3 className="font-semibold text-green-800 text-lg mb-2">{item.name}</h3>
        <p className="text-sm text-gray-600 mb-1">{item.category}</p>
        
        {/* Manager Info */}
        <p className="text-sm text-gray-600 mb-2">
          Manager: 
          <span 
            className="text-green-700 cursor-pointer hover:underline ml-1"
            onClick={() => onManagerClick?.(item.manager.cdsid)}
          >
            {item.manager.name}
          </span>
        </p>
        
        <div className="flex justify-between text-sm">
          <span className={item.available > 0 ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
            Available: {item.available}
          </span>
          <span className="text-gray-500">Total: {item.total}</span>
        </div>
      </div>
      
      {/* Quantity Selector */}
      {!inCart && item.available > 0 && (
        <div className="flex items-center justify-center gap-2 mb-4">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-8 h-8 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-100"
          >
            -
          </button>
          <span className="w-8 text-center">{quantity}</span>
          <button
            onClick={() => setQuantity(Math.min(5, Math.min(item.available, quantity + 1)))}
            className="w-8 h-8 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-100"
          >
            +
          </button>
        </div>
      )}
      
      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        disabled={item.available === 0 || inCart}
        className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
          item.available === 0
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : inCart
            ? 'bg-gray-400 text-white cursor-not-allowed'
            : 'jlr-button-primary hover:bg-green-700'
        }`}
      >
        {item.available === 0 ? 'Not Available' : inCart ? 'In Cart' : 'Add to Cart'}
      </button>
    </div>
  );
};

export default ItemGrid;
