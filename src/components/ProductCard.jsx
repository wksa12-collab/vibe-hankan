// 상품 card 하나: 이미지, 상품명, 가격
// 상품명 버튼이 card 전체를 덮어서 card 어디를 눌러도 상세 modal 이 열린다.
function ProductCard({ product, onOpen }) {
  const imageSrc = `${import.meta.env.BASE_URL}${product.image}`
  // 할인가가 있으면 할인가, 없으면 정가
  const price = (product.salePrice ?? product.price).toLocaleString('ko-KR')

  return (
    <article className="product-card">
      <img className="product-card-img" src={imageSrc} alt="" />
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
        <p className="product-card-price">{price}원</p>
      </div>
    </article>
  )
}

export default ProductCard
