/**
 * examples/ComponentsExample.jsx
 *
 * Topic: Components
 *
 * Shows:
 * 1. Function component basics
 * 2. Composing components
 * 3. Component reuse with different props
 */
import { useState } from 'react';

function Badge({ label, color = 'var(--accent)' }) {
  return (
    <span style={{
      padding: '2px 10px', borderRadius: 20,
      background: `${color}22`, color, fontSize: 11, fontWeight: 600,
    }}>
      {label}
    </span>
  );
}

function ProductCard({ name, price, category, inStock }) {
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 12, padding: 16, display: 'flex', flexDirection: 'column', gap: 8,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>{name}</div>
        <Badge label={category} color="var(--purple)" />
      </div>
      <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--accent)' }}>${price}</div>
      <Badge label={inStock ? '✓ In Stock' : '✗ Out of Stock'} color={inStock ? 'var(--green)' : 'var(--red)'} />
    </div>
  );
}

const PRODUCTS = [
  { name: 'React Course',    price: 29,  category: 'Education', inStock: true  },
  { name: 'TypeScript Book', price: 45,  category: 'Book',      inStock: true  },
  { name: 'VSCode Pro',      price: 149, category: 'Tool',      inStock: false },
];

export default function ComponentsExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
        One ProductCard component — reused 3 times with different props:
      </p>
      {PRODUCTS.map(p => <ProductCard key={p.name} {...p} />)}
    </div>
  );
}
