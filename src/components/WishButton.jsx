import { toggleWish, useWishIds } from '../data/wishStore.js'

// 찜(하트) 버튼: 누를 때마다 ♡ ↔ ♥
// withText: 상세 modal 처럼 글자가 있는 큰 버튼 (없으면 card 의 동그란 아이콘 버튼)
function WishButton({ product, withText = false }) {
  const wished = useWishIds().includes(product.id)

  return (
    <button
      type="button"
      className={`${withText ? 'modal-action-btn' : 'card-icon-btn'} wish-btn${wished ? ' is-wished' : ''}`}
      aria-label={`${product.name} 찜`}
      aria-pressed={wished}
      onClick={() => toggleWish(product.id)}
    >
      {/* GNB 찜 아이콘과 같은 하트 모양 */}
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path
          d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"
          fill={wished ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
      {withText && <span>{wished ? '찜함' : '찜하기'}</span>}
    </button>
  )
}

export default WishButton
