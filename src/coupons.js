// Demo coupons. The wallet is saved in this browser only (localStorage), so each phone keeps its own wallet.
export const COUPONS = [
  'זכית ב1+1 על גלידה בדלק מנטה הקרוב לביתך',
  'זכית ב50% הנחה על פחית זירו בשופרסל הקרוב לביתך',
  'זכית ב1+1 על גלידה בגולדה הקרוב לביתך',
]

const KEY = 'seven-boom-wallet'

export function loadWallet() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? []
  } catch {
    return []
  }
}

function saveWallet(coupons) {
  localStorage.setItem(KEY, JSON.stringify(coupons))
}

// Adds a random coupon to the top of the wallet and returns it.
export function addCoupon() {
  const text = COUPONS[Math.floor(Math.random() * COUPONS.length)]
  const coupon = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, text }
  saveWallet([coupon, ...loadWallet()])
  return coupon
}

// Deletes a coupon once it is redeemed and returns the rest of the wallet.
export function removeCoupon(id) {
  const rest = loadWallet().filter((c) => c.id !== id)
  saveWallet(rest)
  return rest
}
