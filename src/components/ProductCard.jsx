import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white dark:bg-[#1a2130] border border-border-gray dark:border-gray-700 rounded-xl overflow-hidden flex flex-col group hover:shadow-xl transition-shadow">
      <Link to={`/product/${product.id}`}>
        <div className="relative aspect-square overflow-hidden bg-gray-50 dark:bg-gray-800">
          {product.overlayBadges && product.overlayBadges.length > 0 && (
            <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
              {product.overlayBadges.map((badge, index) => (
                <span key={index} className={`${badge.color} text-white text-[10px] font-bold px-2 py-0.5 rounded ${badge.uppercase ? 'uppercase' : ''}`}>
                  {badge.text}
                </span>
              ))}
            </div>
          )}
          <img
            alt={product.name}
            className="w-full h-full object-contain p-8 group-hover:scale-105 transition-transform"
            src={product.image}
          />
        </div>
      </Link>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex gap-2 mb-2">
          {product.badges.map((badge, index) => (
            <span key={index} className={`text-[11px] font-bold px-1.5 py-0.5 rounded ${badge.color}`}>
              {badge.text}
            </span>
          ))}
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-bold text-lg mb-1 line-clamp-2 hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-gray-400 mb-4 font-normal">{product.description}</p>
        <div className="mt-auto">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-secondary-red font-bold text-xl">{product.discount}%</span>
            <span className="text-gray-400 text-sm line-through">₩{product.originalPrice.toLocaleString()}</span>
          </div>
          <div className="text-2xl font-black mb-4">₩{product.price.toLocaleString()}</div>
          <div className="grid grid-cols-2 gap-2">
            <button className="bg-secondary-red hover:bg-secondary-red/90 text-white font-bold py-2.5 rounded-lg text-sm transition-colors">
              장바구니
            </button>
            <button className="bg-primary hover:bg-primary/90 text-white font-bold py-2.5 rounded-lg text-sm transition-colors">
              바로구매
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
