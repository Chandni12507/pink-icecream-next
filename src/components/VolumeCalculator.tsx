'use client';

// Temporarily hidden Capacity & Logistics link
// import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { CONFIG } from '@/data/config';

interface VolumeCalculatorProps {
  defaultVolume?: number;
  maxRange?: number;
  variant?: 'home' | 'capacity';
}

export function VolumeCalculator({
  defaultVolume = 15000,
  maxRange = 150000,
  variant = 'home',
}: VolumeCalculatorProps) {
  const router = useRouter();
  const [volume, setVolume] = useState(defaultVolume);
  const [productType, setProductType] = useState('bulk');
  const [distance, setDistance] = useState<'local' | 'state' | 'other'>('state');
  const [frequency, setFrequency] = useState<'weekly' | 'fortnightly' | 'monthly'>('weekly');

  const safeVolume = Math.min(800000, Math.max(500, isNaN(volume) ? 500 : volume));
  const dropsPerMonth = frequency === 'fortnightly' ? 2 : frequency === 'monthly' ? 1 : 4;
  const perDrop = Math.round(safeVolume / dropsPerMonth);
  const trucksNeeded = Math.ceil(perDrop / CONFIG.capacity.truckLitres);

  const leadDays =
    distance === 'local'
      ? CONFIG.capacity.leadDays.local
      : distance === 'other'
        ? CONFIG.capacity.leadDays.other
        : CONFIG.capacity.leadDays.state;

  const percent = Math.min(
    Math.round((safeVolume / CONFIG.capacity.monthlyLitres) * 100),
    100
  );
  const circumference = 339.29;
  const strokeOffset = circumference - (percent / 100) * circumference;

  let statusClass = 'tool-status';
  let statusText =
    '✓ Comfortably within standard capacity. Direct slot allocation available.';
  if (percent > 50) {
    statusClass = 'tool-status alert';
    statusText =
      '★ Large volume partner. Let us plan dedicated production batches and fleet logistics together.';
  } else if (percent > 20) {
    statusClass = 'tool-status warn';
    statusText =
      '✓ Within capacity. We will reserve a dedicated production slot and cold-chain route.';
  }

  const handleSendRfq = () => {
    try {
      sessionStorage.setItem(
        'rfq_prefill',
        JSON.stringify({
          volume: String(safeVolume),
          frequency,
          distance,
        })
      );
    } catch {
      // Ignore sessionStorage failures
    }
    router.push('/contact?channel=bulk#rfq-form');
  };

  return (
    <div
      className="volume-tool reveal"
      style={
        variant === 'capacity' ? { maxWidth: '960px', marginInline: 'auto' } : undefined
      }
    >
      <div className="tool-grid">
        <div className="tool-field">
          <label htmlFor="vol-range">Monthly Volume (Litres)</label>
          <input
            type="range"
            id="vol-range"
            suppressHydrationWarning
            min={1000}
            max={maxRange}
            step={1000}
            value={Math.min(maxRange, Math.max(1000, safeVolume))}
            aria-label="Monthly Volume Slider"
            onChange={(e) => setVolume(parseInt(e.target.value, 10) || 500)}
          />
          <input
            type="number"
            id="vol-number"
            suppressHydrationWarning
            min={500}
            max={500000}
            value={volume}
            aria-label="Monthly Volume Number"
            onChange={(e) => setVolume(parseInt(e.target.value, 10) || 500)}
          />
        </div>

        <div className="tool-field">
          <label htmlFor="vol-product-type">
            {variant === 'capacity' ? 'Packaging Assortment' : 'Primary Format'}
          </label>
          <select
            id="vol-product-type"
            suppressHydrationWarning
            aria-label={variant === 'capacity' ? 'Packaging Format' : 'Product Format'}
            value={productType}
            onChange={(e) => setProductType(e.target.value)}
          >
            {variant === 'capacity' ? (
              <>
                <option value="bulk">Bulk 5L &amp; 10L Catering Tubs</option>
                <option value="tubs">Retail 500ml / 1000ml Tubs</option>
                <option value="cups">Single-Serve Sealed Cups</option>
                <option value="cones">Double-Dip Crown Cones</option>
              </>
            ) : (
              <>
                <option value="bulk">Bulk / Catering Tubs (5L / 10L)</option>
                <option value="tubs">Retail Consumer Tubs (500ml / 1L)</option>
                <option value="cups">Single-Serve Cups &amp; Cones</option>
                <option value="mixed">Mixed SKU Container Assortment</option>
              </>
            )}
          </select>
        </div>

        <div className="tool-field">
          <label htmlFor="vol-distance">
            {variant === 'capacity' ? 'Consignee Distance' : 'Delivery Region'}
          </label>
          <select
            id="vol-distance"
            suppressHydrationWarning
            aria-label={variant === 'capacity' ? 'Distance Zone' : 'Delivery Region'}
            value={distance}
            onChange={(e) =>
              setDistance(e.target.value as 'local' | 'state' | 'other')
            }
          >
            {variant === 'capacity' ? (
              <>
                <option value="local">Metro Depot (within 100 km)</option>
                <option value="state">Regional Corridor (within 450 km)</option>
                <option value="other">Long Haul Inter-State</option>
              </>
            ) : (
              <>
                <option value="local">Metro / Local Hub (within 100 km)</option>
                <option value="state">Regional / Same State (within 450 km)</option>
                <option value="other">Interstate / Long Haul Fleet</option>
              </>
            )}
          </select>
        </div>

        <div className="tool-field">
          <label htmlFor="vol-freq">
            {variant === 'capacity' ? 'Drop Frequency' : 'Supply Frequency'}
          </label>
          <select
            id="vol-freq"
            suppressHydrationWarning
            aria-label={variant === 'capacity' ? 'Drop Frequency' : 'Supply Frequency'}
            value={frequency}
            onChange={(e) =>
              setFrequency(e.target.value as 'weekly' | 'fortnightly' | 'monthly')
            }
          >
            {variant === 'capacity' ? (
              <>
                <option value="weekly">Weekly (4 drops/month)</option>
                <option value="fortnightly">Fortnightly (2 drops/month)</option>
                <option value="monthly">Monthly Full Load (1 drop)</option>
              </>
            ) : (
              <>
                <option value="weekly">Weekly Drops (4 drops/mo)</option>
                <option value="fortnightly">Fortnightly Drops (2 drops/mo)</option>
                <option value="monthly">Monthly Consolidated Dispatch</option>
              </>
            )}
          </select>
        </div>
      </div>

      <div className="tool-output">
        <div className="capacity-ring-wrap">
          <svg className="ring-svg" viewBox="0 0 140 140" aria-hidden="true">
            <circle className="ring-bg" cx="70" cy="70" r="54"></circle>
            <circle
              className="ring-fill"
              id="vol-ring-fill"
              cx="70"
              cy="70"
              r="54"
              style={{ strokeDashoffset: strokeOffset }}
            ></circle>
            <text x="70" y="65" className="ring-label" id="vol-ring-label">
              {percent}%
            </text>
            <text x="70" y="85" className="ring-sub">
              of plant cap
            </text>
          </svg>
        </div>

        <div>
          <div className="tool-results">
            <div className="result-card">
              <div className="result-card-label">
                {variant === 'capacity' ? 'Volume Per Consignment' : 'Volume Per Drop'}
              </div>
              <div className="result-card-val" id="val-per-drop">
                {perDrop.toLocaleString('en-IN')} L
              </div>
            </div>
            <div className="result-card">
              <div className="result-card-label">Scheduled Drops</div>
              <div className="result-card-val" id="val-drops-month">
                {dropsPerMonth} / mo
              </div>
            </div>
            <div className="result-card">
              <div className="result-card-label">
                {variant === 'capacity' ? 'Reefer Vehicles Needed' : 'Reefer Trucks Needed'}
              </div>
              <div className="result-card-val" id="val-trucks">
                {trucksNeeded} {trucksNeeded > 1 ? 'trucks' : 'truck'}
              </div>
            </div>
            <div className="result-card">
              <div className="result-card-label">Indicative Lead Time</div>
              <div className="result-card-val" id="val-lead-time">
                {leadDays} {leadDays > 1 ? 'days' : 'day'}
              </div>
            </div>
          </div>

          <div id="vol-status" className={statusClass}>
            {statusText}
          </div>

          <div className="tool-footnote">
            {variant === 'capacity'
              ? '* Calculation based on standard 3,000L reefer truck payload.'
              : '* Indicative logistics calculation based on 3,000L refrigerated truck payloads. Final commitment confirmed upon contract quote.'}{' '}
            <span className="review-tag">[sample – client to confirm]</span>
          </div>

          <div className="tool-actions">
            <button
              id="vol-send-rfq"
              type="button"
              suppressHydrationWarning
              className={variant === 'capacity' ? 'btn btn-primary btn-lg' : 'btn btn-primary'}
              onClick={handleSendRfq}
            >
              {variant === 'capacity'
                ? 'Prefill RFQ with These Specs'
                : 'Send this specification to RFQ'}
            </button>
            {/* Temporarily hidden Capacity & Logistics link (preserved for later)
            {variant === 'home' && (
              <Link href="/capacity" className="btn btn-outline">
                Explore Full Logistics Capabilities
              </Link>
            )}
            */}
          </div>
        </div>
      </div>
    </div>
  );
}
