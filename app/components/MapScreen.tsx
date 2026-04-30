'use client';

import { useState } from 'react';
import { Shop } from '../data';

interface MapScreenProps {
  shops: Shop[];
  onShopSelect: (shopId: string) => void;
}

export default function MapScreen({ shops, onShopSelect }: MapScreenProps) {
  const [selectedShop, setSelectedShop] = useState<string | null>(null);

  return (
    <div className="w-full h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 border-b border-gray-100">
        <h1 className="text-xl font-semibold text-gray-900">Квіткова Карта</h1>
        <p className="text-sm text-gray-600">Знайди квіти в Києві</p>
      </div>

      {/* Map area */}
      <div className="flex-1 relative bg-gradient-to-br from-orange-50 to-orange-100 overflow-hidden">
        <svg viewBox="0 0 1000 1000" className="w-full h-full">
          {/* Simplified Kyiv map shape */}
          <path
            d="M 200 300 Q 300 250 400 280 T 700 250 L 750 400 Q 700 500 650 600 L 400 700 Q 300 650 250 550 Z"
            fill="#F3E8E0"
            stroke="#E8D4C0"
            strokeWidth="8"
          />

          {/* Shop pins */}
          {shops.map((shop) => (
            <g key={shop.id}>
              <circle
                cx={shop.pin.x * 1000}
                cy={shop.pin.y * 1000}
                r="35"
                fill={selectedShop === shop.id ? '#FF7A2E' : '#FFA05C'}
                opacity={selectedShop === shop.id ? 1 : 0.8}
                onClick={() => {
                  setSelectedShop(shop.id);
                  setTimeout(() => onShopSelect(shop.id), 300);
                }}
                className="cursor-pointer transition-all hover:r-40"
              />
              <text
                x={shop.pin.x * 1000}
                y={shop.pin.y * 1000 + 12}
                textAnchor="middle"
                fill="white"
                fontSize="28"
                fontWeight="bold"
                className="pointer-events-none"
              >
                ✿
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Selected shop preview */}
      {selectedShop && (
        <div className="px-4 py-4 bg-white border-t border-gray-200 shadow-lg">
          {shops.find(s => s.id === selectedShop) && (
            <div className="space-y-2">
              <h3 className="font-semibold text-gray-900">
                {shops.find(s => s.id === selectedShop)?.name}
              </h3>
              <p className="text-sm text-gray-600">
                {shops.find(s => s.id === selectedShop)?.tagline}
              </p>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-orange-600 font-semibold">
                  {shops.find(s => s.id === selectedShop)?.rating}
                </span>
                <span className="text-gray-600">
                  ({shops.find(s => s.id === selectedShop)?.reviews} відгуків)
                </span>
              </div>
              <button
                onClick={() => onShopSelect(selectedShop)}
                className="w-full mt-3 bg-orange-600 text-white py-2 rounded-lg font-semibold hover:bg-orange-700 transition"
              >
                Переглянути магазин
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
