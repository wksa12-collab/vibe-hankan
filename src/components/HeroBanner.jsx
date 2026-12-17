import '../styles/hero.css'

// 버튼을 누르면 이동할 상품 목록 위치 이름.
// 다음에 만들 상품 목록 영역에 id="product-list" 를 붙이면 연결된다.
export const PRODUCT_LIST_ID = 'product-list'

// 배포 주소(base)에서도 보이도록 BASE_URL 을 앞에 붙인다.
const heroImage = `${import.meta.env.BASE_URL}images/temp/hero-1.svg`

function HeroBanner() {
  // HashRouter 는 주소의 # 을 화면 이동에 쓰므로 href="#..." 대신 스크롤 함수로 이동한다.
  const scrollToList = () => {
    const target = document.getElementById(PRODUCT_LIST_ID)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="hero-inner">
        <h1 className="hero-title">천 원부터 채우는 내 방</h1>
        <p className="hero-desc">
          1,000~5,000원 생활잡화를 퇴근길에 빠르게 골라 담으세요.
        </p>
        <button type="button" className="hero-btn" onClick={scrollToList}>
          상품 보러 가기
        </button>
      </div>
    </section>
  )
}

export default HeroBanner
