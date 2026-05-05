/**
 * examples/UseReducerExample.jsx
 *
 * Topic: useReducer
 *
 * A shopping cart managed entirely with useReducer — shows
 * how complex multi-action state is cleaner than multiple useState calls.
 */
import { useReducer } from 'react';

const PRODUCTS = [
  { id: 1, name: 'React Course',    price: 29 },
  { id: 2, name: 'TS Handbook',     price: 19 },
  { id: 3, name: 'Next.js Starter', price: 39 },
];

// ── Reducer ───────────────────────────────────────────────────────────────────
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find(i => i.id === action.id);
      if (existing) return state.map(i => i.id === action.id ? { ...i, qty: i.qty + 1 } : i);
      return [...state, { ...PRODUCTS.find(p => p.id === action.id), qty: 1 }];
    }
    case 'REMOVE':
      return state.filter(i => i.id !== action.id);
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

export default function UseReducerExample() {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      {/* Products */}
      <div style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span style={label}>Products</span>
        {PRODUCTS.map(p => (
          <div key={p.id} style={row}>
            <span style={{ flex: 1, fontSize: 13, color: 'var(--text-primary)' }}>{p.name}</span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)', marginRight: 8 }}>${p.price}</span>
            <button onClick={() => dispatch({ type: 'ADD', id: p.id })} style={addBtn}>+ Add</button>
          </div>
        ))}
      </div>

      {/* Cart */}
      <div style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span style={label}>Cart ({cart.length} items)</span>
        {cart.length === 0 && (
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Empty — add something</span>
        )}
        {cart.map(i => (
          <div key={i.id} style={row}>
            <span style={{ flex: 1, fontSize: 13, color: 'var(--text-primary)' }}>{i.name} ×{i.qty}</span>
            <button onClick={() => dispatch({ type: 'REMOVE', id: i.id })} style={removeBtn}>✕</button>
          </div>
        ))}
        {cart.length > 0 && (
          <>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 8, fontSize: 14, fontWeight: 700, color: 'var(--accent)' }}>
              Total: ${total}
            </div>
            <button onClick={() => dispatch({ type: 'CLEAR' })} style={clearBtn}>Clear cart</button>
          </>
        )}
      </div>
    </div>
  );
}

const label   = { fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase' };
const row     = { display: 'flex', alignItems: 'center', padding: '8px 10px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8 };
const addBtn  = { padding: '4px 10px', border: '1px solid rgba(78,201,148,0.3)', borderRadius: 6, background: 'rgba(78,201,148,0.08)', color: 'var(--green)', cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: 12 };
const removeBtn = { padding: '4px 8px', border: '1px solid rgba(255,107,107,0.3)', borderRadius: 6, background: 'rgba(255,107,107,0.08)', color: 'var(--red)', cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: 12 };
const clearBtn  = { padding: '7px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--bg-hover)', color: 'var(--text-muted)', cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: 12 };
