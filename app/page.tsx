'use client';

import { useState } from 'react';
import { SHOPS, BOUQUETS } from './data';
import MapScreen from './components/MapScreen';
import ShopScreen from './components/ShopScreen';
import BouquetScreen from './components/BouquetScreen';

export default function Home() {
  const [screen, setScreen] = useState<'map' | 'shop' | 'bouquet'>('map');
  const [selectedShop, setSelectedShop] = useState(SHOPS[0]);
  const [selectedBouquet, setSelectedBouquet] = useState(BOUQUETS[0]);

  const handleShopSelect = (shopId: string) => {
    const shop = SHOPS.find(s => s.id === shopId);
    if (shop) {
      setSelectedShop(shop);
      setScreen('shop');
    }
  };

  const handleBouquetSelect = (bouquetId: string) => {
    const bouquet = BOUQUETS.find(b => b.id === bouquetId);
    if (bouquet) {
      setSelectedBouquet(bouquet);
      setScreen('bouquet');
    }
  };

  return (
    <main className="w-full h-screen bg-gray-50">
      {screen === 'map' && (
        <MapScreen shops={SHOPS} onShopSelect={handleShopSelect} />
      )}
      {screen === 'shop' && (
        <ShopScreen
          shop={selectedShop}
          bouquets={BOUQUETS}
          onBack={() => setScreen('map')}
          onBouquetSelect={handleBouquetSelect}
        />
      )}
      {screen === 'bouquet' && (
        <BouquetScreen
          bouquet={selectedBouquet}
          shop={selectedShop}
          onBack={() => setScreen('shop')}
        />
      )}
    </main>
  );
}
