'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCT_MODAL_DATA } from '@/data/products';
import type { CartItem, ProductModalData } from '@/types';

const CART_KEY = 'pink_ice_cream_cart';
const QUOTE_KEY = 'pink_ice_cream_quote';

interface AddItemInput {
  id: string;
  name: string;
  category: string;
  pack: string;
  img?: string;
  qty?: number;
}

interface EnquiryContextValue {
  cart: CartItem[];
  totalCount: number;
  addToCart: (item: AddItemInput) => void;
  updateQty: (id: string, qty: number) => void;
  decrementOrRemove: (id: string) => void;
  removeFromCart: (id: string) => void;
  removeManyFromCart: (ids: string[]) => void;
  clearCart: () => void;
  isInCart: (id: string) => boolean;
  activeProductModal: ProductModalData | null;
  openProductModal: (productId: string) => void;
  closeProductModal: () => void;
  isQuoteDrawerOpen: boolean;
  openQuoteDrawer: () => void;
  closeQuoteDrawer: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

function readStoredCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const rawCart = localStorage.getItem(CART_KEY);
    if (rawCart) {
      const parsed = JSON.parse(rawCart);
      if (Array.isArray(parsed)) return parsed;
    }
    const rawQuote = localStorage.getItem(QUOTE_KEY);
    if (rawQuote) {
      const parsed = JSON.parse(rawQuote);
      if (Array.isArray(parsed)) {
        return parsed.map((q: { id: string; name: string; pack?: string; qty?: number }) => ({
          id: q.id,
          name: q.name,
          category: 'Commercial Range',
          pack: q.pack || 'Standard pack',
          img: '',
          qty: q.qty || 1,
        }));
      }
    }
  } catch {
    return [];
  }
  return [];
}

function persistCart(items: CartItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    localStorage.setItem(
      QUOTE_KEY,
      JSON.stringify(items.map((i) => ({ id: i.id, name: i.name, pack: i.pack, qty: i.qty })))
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [activeProductModal, setActiveProductModal] = useState<ProductModalData | null>(null);
  const [isQuoteDrawerOpen, setIsQuoteDrawerOpen] = useState(false);

  useEffect(() => {
    setCart(readStoredCart());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      persistCart(cart);
    }
  }, [cart, hydrated]);

  const totalCount = useMemo(
    () => cart.reduce((sum, item) => sum + (item.qty || 1), 0),
    [cart]
  );

  const addToCart = useCallback((input: AddItemInput) => {
    const qty = Math.max(1, input.qty ?? 1);
    setCart((prev) => {
      const existing = prev.find((i) => i.id === input.id);
      if (existing) {
        return prev.map((i) => (i.id === input.id ? { ...i, qty: i.qty + qty } : i));
      }
      return [
        ...prev,
        {
          id: input.id,
          name: input.name,
          category: input.category || 'General',
          pack: input.pack || 'Standard pack',
          img: input.img || '',
          qty,
        },
      ];
    });
  }, []);

  const updateQty = useCallback((id: string, qty: number) => {
    const safeQty = Math.max(1, qty || 1);
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty: safeQty } : i)));
  }, []);

  const decrementOrRemove = useCallback((id: string) => {
    setCart((prev) => {
      const target = prev.find((i) => i.id === id);
      if (!target) return prev;
      if (target.qty > 1) {
        return prev.map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i));
      }
      return prev.filter((i) => i.id !== id);
    });
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const removeManyFromCart = useCallback((ids: string[]) => {
    const idSet = new Set(ids);
    setCart((prev) => prev.filter((i) => !idSet.has(i.id)));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    if (typeof window !== 'undefined') {
      localStorage.removeItem(CART_KEY);
      localStorage.removeItem(QUOTE_KEY);
    }
  }, []);

  const isInCart = useCallback(
    (id: string) => cart.some((i) => i.id === id),
    [cart]
  );

  const openProductModal = useCallback((productId: string) => {
    const product = PRODUCT_MODAL_DATA[productId];
    if (product) {
      setActiveProductModal(product);
    }
  }, []);

  const closeProductModal = useCallback(() => {
    setActiveProductModal(null);
  }, []);

  const openQuoteDrawer = useCallback(() => setIsQuoteDrawerOpen(true), []);
  const closeQuoteDrawer = useCallback(() => setIsQuoteDrawerOpen(false), []);

  const value = useMemo(
    () => ({
      cart,
      totalCount,
      addToCart,
      updateQty,
      decrementOrRemove,
      removeFromCart,
      removeManyFromCart,
      clearCart,
      isInCart,
      activeProductModal,
      openProductModal,
      closeProductModal,
      isQuoteDrawerOpen,
      openQuoteDrawer,
      closeQuoteDrawer,
    }),
    [
      cart,
      totalCount,
      addToCart,
      updateQty,
      decrementOrRemove,
      removeFromCart,
      removeManyFromCart,
      clearCart,
      isInCart,
      activeProductModal,
      openProductModal,
      closeProductModal,
      isQuoteDrawerOpen,
      openQuoteDrawer,
      closeQuoteDrawer,
    ]
  );

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry(): EnquiryContextValue {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error('useEnquiry must be used inside EnquiryProvider');
  }
  return ctx;
}
