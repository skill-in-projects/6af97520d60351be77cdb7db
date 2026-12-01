import { Link } from 'react-router-dom'

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: 24,
    boxSizing: 'border-box',
    fontFamily: 'system-ui, sans-serif',
    background: '#111827',
    color: '#f9fafb',
    textAlign: 'center',
  },
  title: { fontSize: 44, margin: 0, color: '#ff5a36' },
  text: { maxWidth: 420, margin: 0, color: '#d1d5db', lineHeight: 1.5 },
  button: {
    padding: '14px 32px',
    borderRadius: 999,
    background: '#ff5a36',
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 18,
    textDecoration: 'none',
  },
  walletLink: { color: '#d1d5db' },
  list: { maxWidth: 420, margin: 0, paddingLeft: 20, color: '#d1d5db', textAlign: 'right', lineHeight: 1.7 },
}

export default function Home() {
  return (
    <main style={styles.page} dir="rtl">
      <h1 style={styles.title}>7 בום קופון</h1>
      <p style={styles.text}>החזק מעמד 7 שניות בין המכשולים ותזכה בקופון הנחה בחנויות באזור שלך.</p>
      <Link to="/play" style={styles.button}>שחקו עכשיו</Link>
      <Link to="/wallet" style={styles.walletLink}>הארנק שלי</Link>
      <h2 style={{ fontSize: 20, margin: '16px 0 0' }}>איך משחקים</h2>
      <ul style={styles.list}>
        <li>זוזו שמאלה או ימינה בין שלושה נתיבים.</li>
        <li>כל 7 שניות שתחזיקו מעמד מזכות בקופון חדש.</li>
        <li>התרסקות על מכשול מסיימת את הסיבוב.</li>
        <li>הקופונים נשמרים בארנק, ואפשר לממש אותם שם.</li>
      </ul>
    </main>
  )
}
