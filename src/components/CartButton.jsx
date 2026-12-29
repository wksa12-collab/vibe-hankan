import { toggleCart, useCart } from '../data/cartStore.js'

// 장바구니 버튼: 누르면 담기고 색이 바뀐다. 다시 누르면 빠진다.
// withText: 상세 modal 처럼 글자가 있는 큰 버튼 (없으면 card 의 동그란 아이콘 버튼)
function CartButton({ product, withText = false }) {
  const inCart = useCart().some((item) => item.id === product.id)
  const soldOut = product.stock === 0
  const text = soldOut ? '품절' : inCart ? '장바구니에 담김' : '장바구니 담기'

  return (
    <button
      type="button"
      className={`${withText ? 'modal-action-btn' : 'card-icon-btn'} cart-btn${inCart ? ' is-in-cart' : ''}`}
      aria-label={`${product.name} 장바구니 담기`}
      aria-pressed={inCart}
      disabled={soldOut}
      onClick={() => toggleCart(product)}
    >
      {/* GNB 장바구니 아이콘과 같은 모양 */}
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path
          d="M3 4h2.5l2 11h11l2-8H7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="9" cy="19.5" r="1.4" fill="currentColor" />
        <circle cx="17" cy="19.5" r="1.4" fill="currentColor" />
      </svg>
      {withText && <span>{text}</span>}
    </button>
  )
}

export default CartButton
