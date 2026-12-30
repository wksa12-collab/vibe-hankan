import CartButton from './CartButton.jsx'
import WishButton from './WishButton.jsx'

// 상품 card 하나: 이미지, 찜·장바구니 버튼, 품절 / NEW / BEST badge, 상품명, 가격, 할인률
// 상품명 버튼이 card 전체를 덮어서 card 어디를 눌러도 상세 modal 이 열린다.
// 찜·장바구니 버튼은 그 위에 따로 올려 두어서 눌러도 modal 이 열리지 않는다.
function ProductCard({ product, onOpen }) {
  const imageSrc = `${import.meta.env.BASE_URL}${product.image}`
  const soldOut = product.stock === 0
  const hasSale = product.salePrice !== null && product.salePrice < product.price
  // 할인률(%): 상세 modal 과 같은 계산 (소수점은 반올림)
  const saleRate = hasSale ? Math.round((1 - product.salePrice / product.price) * 100) : 0
  const won = (value) => `${value.toLocaleString('ko-KR')}원`

  return (
    <article className="product-card">
      <div className={`product-card-img-wrap${soldOut ? ' is-sold-out' : ''}`}>
        <img className="product-card-img" src={imageSrc} alt="" />
        <div className="product-card-actions">
          <WishButton product={product} />
          <CartButton product={product} />
        </div>
      </div>
      {(soldOut || product.isNew || product.isBest) && (
        <div className="product-card-badges">
          {soldOut && <span className="modal-badge modal-badge-sold-out">품절</span>}
          {product.isNew && <span className="modal-badge modal-badge-new">NEW</span>}
          {product.isBest && <span className="modal-badge modal-badge-best">BEST</span>}
        </div>
      )}
      <div className="product-card-body">
        <h3 className="product-card-name">
          <button
            type="button"
            className="product-card-btn"
            onClick={() => onOpen(product)}
            aria-haspopup="dialog"
          >
            {product.name}
          </button>
        </h3>
        {/* 할인 상품은 상세 modal 처럼 정가에 줄을 긋고 할인가를 함께 보여 준다 */}
        {hasSale ? (
          <p className="product-card-price">
            <del className="product-card-price-original">
              <span className="modal-sr-only">정가 </span>
              {won(product.price)}
            </del>
            <span className="product-card-price-now">
              <span className="modal-sr-only">할인가 </span>
              {won(product.salePrice)}
            </span>
            <span className="product-card-price-rate">
              {saleRate}%<span className="modal-sr-only"> 할인</span>
            </span>
          </p>
        ) : (
          <p className="product-card-price">
            <span className="product-card-price-now">{won(product.price)}</span>
          </p>
        )}
      </div>
    </article>
  )
}

export default ProductCard
