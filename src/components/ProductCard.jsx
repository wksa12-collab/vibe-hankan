// 상품 card 하나: 이미지, 상품명, 가격
function ProductCard({ product }) {
  const imageSrc = `${import.meta.env.BASE_URL}${product.image}`
  const price = product.price.toLocaleString('ko-KR')

  return (
    <article className="product-card">
      <img className="product-card-img" src={imageSrc} alt={product.name} />
      <div className="product-card-body">
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-price">{price}원</p>
      </div>
    </article>
  )
}

export default ProductCard
