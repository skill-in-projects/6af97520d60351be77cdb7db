import { useState } from 'react'
import { Link } from 'react-router-dom'
import { loadWallet, removeCoupon } from '../coupons.js'

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    boxSizing: 'border-box',
    fontFamily: 'system-ui, sans-serif',
    background: '#111827',
    color: '#f9fafb',
  },
  topBar: { width: 360, maxWidth: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  link: { color: '#d1d5db' },
  empty: { color: '#9ca3af', marginTop: 40, textAlign: 'center' },
  list: { width: 360, maxWidth: '100%', margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 },
  card: { background: '#1f2937', borderRadius: 16, padding: 16, display: 'flex', flexDirection: 'column', gap: 12 },
  text: { margin: 0, lineHeight: 1.5, fontSize: 16 },
  redeemBtn: {
    padding: '12px 0',
    borderRadius: 12,
    border: 'none',
    background: '#ff5a36',
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
    cursor: 'pointer',
  },
}

export default function Wallet() {
  const [coupons, setCoupons] = useState(loadWallet)

  const redeem = (id) => setCoupons(removeCoupon(id))

  return (
    <main style={styles.page} dir="rtl">
      <div style={styles.topBar}>
        <Link to="/play" style={styles.link}>למשחק</Link>
        <strong>הארנק שלי</strong>
      </div>
      {coupons.length === 0 ? (
        <p style={styles.empty}>אין קופונים עדיין. החזק מעמד 7 שניות במשחק כדי לזכות!</p>
      ) : (
        <ul style={styles.list}>
          {coupons.map((coupon) => (
            <li key={coupon.id} style={styles.card}>
              <p style={styles.text}>{coupon.text}</p>
              <button type="button" style={styles.redeemBtn} onClick={() => redeem(coupon.id)}>
                מימוש הקופון
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
