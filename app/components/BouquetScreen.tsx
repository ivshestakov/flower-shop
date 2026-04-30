'use client';

import { Shop, Bouquet } from '../data';

interface BouquetScreenProps {
  bouquet: Bouquet;
  shop: Shop;
  onBack: () => void;
}

export default function BouquetScreen({
  bouquet,
  shop,
  onBack,
}: BouquetScreenProps) {
  return (
    <div className="w-full h-full flex flex-col bg-white overflow-hidden">
      {/* Header */}
      <div className="px-4 py-4 border-b border-gray-100 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-2xl text-gray-600 hover:text-gray-900"
        >
          ←
        </button>
        <h1 className="text-xl font-semibold text-gray-900">{bouquet.name}</h1>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        {/* Bouquet preview */}
        <div
          className="w-full h-64 relative overflow-hidden"
          style={{ background: bouquet.bg }}
        />

        {/* Details */}
        <div className="px-4 py-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            {bouquet.price} ₴
          </h2>
          <p className="text-sm text-gray-600 mb-3">{bouquet.desc}</p>

          <div className="space-y-3 mb-4">
            <div>
              <p className="text-xs text-gray-500 uppercase font-semibold mb-1">
                Розмір
              </p>
              <p className="text-sm text-gray-900">{bouquet.size}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-semibold mb-1">
                Композиція
              </p>
              <p className="text-sm text-gray-700">{bouquet.flowers}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-semibold mb-1">
                З магазину
              </p>
              <p className="text-sm text-orange-600 font-semibold">
                {shop.name}
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="space-y-2 mt-4">
            <a
              href={`tel:${shop.phone}`}
              className="block w-full bg-orange-600 text-white py-3 rounded-lg font-semibold text-center hover:bg-orange-700 transition"
            >
              Замовити
            </a>
            <a
              href={`https://${shop.site}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-gray-100 text-gray-900 py-3 rounded-lg font-semibold text-center hover:bg-gray-200 transition"
            >
              Відвідати сайт
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
