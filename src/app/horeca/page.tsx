'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { HorecaCatalogSection } from '@/components/HorecaCatalogSection';
import { VolumeCalculator } from '@/components/VolumeCalculator';
import { useEnquiry } from '@/context/EnquiryContext';
import { PRODUCT_MODAL_DATA } from '@/data/products';

function HorecaContent() {
  const searchParams = useSearchParams();
  const { addToCart, openProductModal } = useEnquiry();
  const [activeTier, setActiveTier] = useState<'premium' | 'demand' | 'additional'>('premium');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const viewParam = searchParams.get('view') || searchParams.get('product');
    if (viewParam && PRODUCT_MODAL_DATA[viewParam]) {
      openProductModal(viewParam);
    }
  }, [searchParams, openProductModal]);

  const handleAdd = (item: {
    id: string;
    name: string;
    category: string;
    pack: string;
    img: string;
  }) => {
    addToCart({ ...item, qty: 1 });
    setAddedIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [item.id]: false }));
    }, 1400);
  };

  return (
    <>
      <HorecaCatalogSection
        activeTier={activeTier}
        onTierChange={setActiveTier}
        addedIds={addedIds}
        onAdd={handleAdd}
      />

      <section
        id="volume-calculator"
        className="section-pad bg-frost"
        aria-labelledby="horeca-calc-heading"
        style={{ borderTop: '1px solid var(--line-pink)' }}
      >
        <div className="container">
          <div className="text-center mb-4 reveal">
            <span className="section-label">HORECA Volume &amp; Fleet Calculator</span>
            <h2 id="horeca-calc-heading">Plan your bulk HORECA supply</h2>
            <p style={{ marginInline: 'auto', color: 'var(--text-body)' }}>
              Estimate monthly tub volume, delivery cadence, and -18°C reefer truck allocation for
              your hotel, banquet kitchen, or catering contract.
            </p>
          </div>

          <VolumeCalculator defaultVolume={15000} maxRange={150000} variant="home" />
        </div>
      </section>
    </>
  );
}

export default function HorecaPage() {
  return (
    <Suspense fallback={null}>
      <HorecaContent />
    </Suspense>
  );
}
