import { Link } from 'react-router-dom'
import ProductStatus from '../components/ProductStatus.jsx'
import { useProducts } from '../data/productStore.js'
import { sellingPrice } from '../data/productSorts.js'
import { removeFromCart, setCartQuantity, useCart } from '../data/cartStore.js'
import '../styles/simple-page.css'
import '../styles/cart.css'

const won = (value) => `${value.toLocaleString('ko-KR')}원`

// 장바구니 화면 (#/cart): 담은 상품, 수량 바꾸기, 삭제, 합계
function Cart() {
  const { status, products } = useProducts()
  const cartItems = useCart()

  if (cartItems.length === 0) {
    return (
      <main className="simple-page">
        <h1 className="simple-page-title">장바구니</h1>
        <p className="simple-page-text simple-page-empty">담은 상품이 없습니다.</p>
        <Link to="/products" className="simple-page-btn">필요한 것 찾기</Link>
      </main>
    )
  }

  if (status !== 'ready') {
    return (
      <main className="simple-page">
        <h1 className="simple-page-title">장바구니</h1>
        <ProductStatus status={status} />
      </main>
    )
  }

  const items = cartItems.map((item) => ({
    ...item,
    product: products.find((product) => product.id === item.id),
  }))
  const total = items.reduce((sum, item) => sum + sellingPrice(item.product) * item.quantity, 0)

  return (
    <main className="simple-page">
      <h1 className="simple-page-title">장바구니</h1>
      <ul className="cart-list">
        {items.map(({ id, quantity, product }) => (
          <li key={id} className="cart-item">
            <img className="cart-item-img" src={`${import.meta.env.BASE_URL}${product.image}`} alt="" />
            <div className="cart-item-info">
              <h2 className="cart-item-name">{product.name}</h2>
              <p className="cart-item-price">{won(sellingPrice(product))}</p>
            </div>
            <div className="cart-item-quantity" role="group" aria-label={`${product.name} 수량`}>
              <button
                type="button"
                aria-label="수량 줄이기"
                disabled={quantity <= 1}
                onClick={() => setCartQuantity(product, quantity - 1)}
              >
                −
              </button>
              <span aria-live="polite">{quantity}</span>
              <button
                type="button"
                aria-label="수량 늘리기"
                disabled={quantity >= product.stock}
                onClick={() => setCartQuantity(product, quantity + 1)}
              >
                +
              </button>
            </div>
            <p className="cart-item-sum">{won(sellingPrice(product) * quantity)}</p>
            <button
              type="button"
              className="cart-item-remove"
              aria-label={`${product.name} 삭제`}
              onClick={() => removeFromCart(id)}
            >
              삭제
            </button>
          </li>
        ))}
      </ul>
      <p className="cart-total">
        합계 <strong>{won(total)}</strong>
      </p>
    </main>
  )
}

export default Cart
