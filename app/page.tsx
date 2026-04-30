'use client';

import { useMemo, useState } from 'react';
import { SHOPS, BOUQUETS, Shop } from './data';
import { ScreenMap } from './components/screens/ScreenMap';
import { ScreenShop } from './components/screens/ScreenShop';
import { ScreenCatalog } from './components/screens/ScreenCatalog';
import { ScreenBouquet } from './components/screens/ScreenBouquet';
import { ScreenCart, CartItem } from './components/screens/ScreenCart';
import { ScreenAddress } from './components/screens/ScreenAddress';
import { ScreenPayment } from './components/screens/ScreenPayment';
import { ScreenStatus } from './components/screens/ScreenStatus';

type Screen = 'map' | 'shop' | 'catalog' | 'bouquet' | 'cart' | 'address' | 'payment' | 'status';

export default function Home() {
  const [screen, setScreen] = useState<Screen>('map');
  const [selectedShopId, setSelectedShopId] = useState<string | null>(null);
  const [openedShopId, setOpenedShopId] = useState<string>(SHOPS[0].id);
  const [openedBouquetId, setOpenedBouquetId] = useState<string>(BOUQUETS[0].id);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [, setAddress] = useState<string>('');

  const openedShop: Shop = SHOPS.find((s) => s.id === openedShopId) || SHOPS[0];
  const openedBouquet = BOUQUETS.find((b) => b.id === openedBouquetId) || BOUQUETS[0];

  const bouquetsById = useMemo(
    () => Object.fromEntries(BOUQUETS.map((b) => [b.id, b])),
    [],
  );

  const cartTotal = useMemo(() => {
    const subtotal = cartItems.reduce((s, it) => s + (bouquetsById[it.bouquetId]?.price || 0) * it.qty, 0);
    return subtotal + (subtotal > 0 ? 99 : 0);
  }, [cartItems, bouquetsById]);

  return (
    <main style={{ width: '100%', height: '100dvh', overflow: 'hidden' }}>
      {screen === 'map' && (
        <ScreenMap
          shops={SHOPS}
          selectedId={selectedShopId}
          onSelectShop={setSelectedShopId}
          onOpenShop={(id) => {
            setOpenedShopId(id);
            setScreen('shop');
          }}
        />
      )}
      {screen === 'shop' && (
        <ScreenShop
          shop={openedShop}
          onBack={() => setScreen('map')}
          onOpenCatalog={() => setScreen('catalog')}
        />
      )}
      {screen === 'catalog' && (
        <ScreenCatalog
          shop={openedShop}
          bouquets={BOUQUETS}
          onBack={() => setScreen('shop')}
          onOpenBouquet={(id) => {
            setOpenedBouquetId(id);
            setScreen('bouquet');
          }}
        />
      )}
      {screen === 'bouquet' && (
        <ScreenBouquet
          bouquet={openedBouquet}
          shop={openedShop}
          onBack={() => setScreen('catalog')}
          onAddToCart={(bouquetId, size) => {
            setCartItems((prev) => {
              const existing = prev.find((it) => it.bouquetId === bouquetId && it.size === size);
              if (existing) {
                return prev.map((it) => (it.id === existing.id ? { ...it, qty: it.qty + 1 } : it));
              }
              return [...prev, { id: `${bouquetId}-${size}-${Date.now()}`, bouquetId, size, qty: 1 }];
            });
            setScreen('cart');
          }}
        />
      )}
      {screen === 'cart' && (
        <ScreenCart
          items={cartItems}
          bouquetsById={bouquetsById}
          shop={openedShop}
          onBack={() => setScreen('bouquet')}
          onCheckout={() => setScreen('address')}
          onUpdateQty={(id, qty) =>
            setCartItems((prev) =>
              qty === 0 ? prev.filter((it) => it.id !== id) : prev.map((it) => (it.id === id ? { ...it, qty } : it)),
            )
          }
        />
      )}
      {screen === 'address' && (
        <ScreenAddress onBack={() => setScreen('cart')} onContinue={() => setScreen('payment')} setAddress={setAddress} />
      )}
      {screen === 'payment' && (
        <ScreenPayment total={cartTotal} onBack={() => setScreen('address')} onPay={() => setScreen('status')} />
      )}
      {screen === 'status' && (
        <ScreenStatus
          shop={openedShop}
          onBack={() => setScreen('payment')}
          onReturnHome={() => {
            setCartItems([]);
            setSelectedShopId(null);
            setScreen('map');
          }}
        />
      )}
    </main>
  );
}
