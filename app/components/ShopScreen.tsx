'use client';

import { Shop, Bouquet } from '../data';

interface ShopScreenProps {
  shop: Shop;
  bouquets: Bouquet[];
  onBack: () => void;
  onBouquetSelect: (bouquetId: string) => void;
}

export default function ShopScreen({
  shop,
  bouquets,
  onBack,
  onBouquetSelect,
}: ShopScreenProps) {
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
        <h1 className="text-xl font-semibold text-gray-900">{shop.name}</h1>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        {/* Shop header card */}
        <div className="px-4 py-4 bg-gradient-to-br from-orange-50 to-orange-100">
          <p className="text-orange-700 font-semibold text-sm mb-2">
            {shop.tagline}
          </p>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg font-bold text-orange-600">{shop.rating}</span>
            <span className="text-sm text-gray-600">
              {shop.reviews} відгуків • {shop.distance}
            </span>
          </div>
          <p className="text-sm text-gray-700 mb-3">{shop.desc}</p>

          {/* Contact info */}
          <div className="space-y-2 text-sm text-gray-700">
            <div>
              <span className="font-semibold">Адреса:</span> {shop.address}
            </div>
            <div>
              <span className="font-semibold">Час роботи:</span> {shop.hours}
            </div>
            <div className="flex gap-2">
              <a
                href={`tel:${shop.phone}`}
                className="text-orange-600 font-semibold hover:underline"
              >
                {shop.phone}
              </a>
              <a
                href={`https://${shop.site}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-600 font-semibold hover:underline"
              >
                {shop.site}
              </a>
            </div>
          </div>
        </div>

        {/* Bouquets section */}
        <div className="px-4 py-4">
          <h2 className="font-semibold text-gray-900 mb-3">Популярні букети</h2>
          <div className="grid grid-cols-2 gap-3">
            {bouquets.map((bouquet) => (
              <button
                key={bouquet.id}
                onClick={() => onBouquetSelect(bouquet.id)}
                className="text-left"
              >
                <div
                  className="h-32 rounded-lg mb-2 relative overflow-hidden shadow-sm hover:shadow-md transition"
                  style={{ background: bouquet.bg }}
                />
                <h3 className="font-semibold text-gray-900 text-sm">
                  {bouquet.name}
                </h3>
                <p className="text-sm text-gray-600">{bouquet.size}</p>
                <p className="text-orange-600 font-bold text-sm">
                  {bouquet.price} ₴
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
