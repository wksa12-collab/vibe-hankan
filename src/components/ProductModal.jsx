import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import CartButton from './CartButton.jsx'
import WishButton from './WishButton.jsx'
import '../styles/modal.css'

// 상품 상세 modal: 이미지, 상품명, 카테고리, 가격, 할인률, 설명, 재고, NEW / BEST / 품절 badge, 찜·장바구니 버튼
// 닫기: x 버튼, 바깥 어두운 배경 클릭, Esc 키
function ProductModal({ product, onClose }) {
  const modalRef = useRef(null)
  const closeBtnRef = useRef(null)

  // 열릴 때: x 버튼에 초점, 뒤쪽 화면 스크롤 막기
  // 닫힐 때: 스크롤을 원래대로, 눌렀던 card 로 초점을 돌려준다
  useEffect(() => {
    const opener = document.activeElement
    const { body } = document
    const prevOverflow = body.style.overflow
    const prevPaddingRight = body.style.paddingRight
    // 스크롤바가 사라지면서 화면이 옆으로 밀리지 않게 그 폭만큼 채운다
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`
    closeBtnRef.current?.focus()

    return () => {
      body.style.overflow = prevOverflow
      body.style.paddingRight = prevPaddingRight
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [])

  // Esc 로 닫기, Tab 을 눌러도 초점이 modal 밖으로 나가지 않게
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || !modalRef.current) return

      const focusable = modalRef.current.querySelectorAll(
        'button:not(:disabled), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  // 어두운 배경 자체를 눌렀을 때만 닫는다 (modal 안쪽 클릭은 닫지 않음)
  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose()
  }

  const imageSrc = `${import.meta.env.BASE_URL}${product.image}`
  const soldOut = product.stock === 0
  const hasSale = product.salePrice !== null && product.salePrice < product.price
  // 할인률(%): 소수점은 반올림
  const saleRate = hasSale ? Math.round((1 - product.salePrice / product.price) * 100) : 0
  const won = (value) => `${value.toLocaleString('ko-KR')}원`
  const titleId = `product-modal-title-${product.id}`

  return createPortal(
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div
        ref={modalRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          ref={closeBtnRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="닫기"
        >
          ×
        </button>

        <div className={`modal-img-wrap${soldOut ? ' is-sold-out' : ''}`}>
          <img className="modal-img" src={imageSrc} alt={product.name} />
        </div>

        <div className="modal-body">
          <div className="modal-badges">
            {product.isNew && <span className="modal-badge modal-badge-new">NEW</span>}
            {product.isBest && <span className="modal-badge modal-badge-best">BEST</span>}
            {soldOut && <span className="modal-badge modal-badge-sold-out">품절</span>}
          </div>

          <p className="modal-category">{product.category}</p>
          <h2 id={titleId} className="modal-name">{product.name}</h2>

          {hasSale ? (
            <p className="modal-price">
              <del className="modal-price-original">
                <span className="modal-sr-only">정가 </span>
                {won(product.price)}
              </del>
              <strong className="modal-price-now">
                <span className="modal-sr-only">할인가 </span>
                {won(product.salePrice)}
              </strong>
              <span className="modal-price-rate">{saleRate}% 할인</span>
            </p>
          ) : (
            <p className="modal-price">
              <strong className="modal-price-now">{won(product.price)}</strong>
            </p>
          )}

          <p className="modal-desc">{product.description}</p>
          <p className="modal-stock">재고 {product.stock}개</p>

          {soldOut && <p className="modal-sold-out-text">지금은 품절된 상품이에요.</p>}

          <div className="modal-actions">
            <WishButton product={product} withText />
            <CartButton product={product} withText />
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default ProductModal
