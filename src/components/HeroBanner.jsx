import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { heroSlides } from '../data/heroSlides.js'
import { productsPath } from '../data/productTabs.js'
import '../styles/hero.css'

// 버튼을 누르면 이동할 상품 목록 위치 이름.
// 상품 목록 영역에 id="product-list" 가 붙어 있다.
export const PRODUCT_LIST_ID = 'product-list'

const AUTOPLAY_TIME = 4000 // 4초마다 다음 장
const SWIPE_DISTANCE = 50 // 손가락을 50px 넘게 밀어야 넘어간다

// 컴퓨터 설정의 '움직임 줄이기'가 켜져 있는지 알려 준다.
function usePrefersReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)'
  const [reduced, setReduced] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const media = window.matchMedia(query)
    const handleChange = () => setReduced(media.matches)
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  return reduced
}

function HeroBanner() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const reducedMotion = usePrefersReducedMotion()
  const touchStart = useRef(null)
  const total = heroSlides.length

  const goTo = (index) => setCurrent((index + total) % total)
  const goPrev = () => goTo(current - 1)
  const goNext = () => goTo(current + 1)

  // autoplay: 장이 바뀔 때마다 4초를 새로 센다. 마우스를 올렸거나 '움직임 줄이기'면 멈춘다.
  useEffect(() => {
    if (paused || reducedMotion) return undefined
    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % total)
    }, AUTOPLAY_TIME)
    return () => clearTimeout(timer)
  }, [current, paused, reducedMotion, total])

  // HashRouter 는 주소의 # 을 화면 이동에 쓰므로 href="#..." 대신 스크롤 함수로 이동한다.
  const scrollToList = () => {
    const target = document.getElementById(PRODUCT_LIST_ID)
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
    }
  }

  // 휴대폰 swipe: 손가락을 왼쪽으로 밀면 다음 장, 오른쪽으로 밀면 이전 장
  const handleTouchStart = (event) => {
    const touch = event.touches[0]
    touchStart.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (event) => {
    if (!touchStart.current) return
    const touch = event.changedTouches[0]
    const moveX = touch.clientX - touchStart.current.x
    const moveY = touch.clientY - touchStart.current.y
    touchStart.current = null

    // 위아래 스크롤보다 옆으로 더 많이 밀었을 때만 넘긴다.
    if (Math.abs(moveX) < SWIPE_DISTANCE || Math.abs(moveX) < Math.abs(moveY)) return
    if (moveX < 0) goNext()
    else goPrev()
  }

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="주요 소식"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {heroSlides.map((slide, index) => {
        const active = index === current
        // 첫 장 제목만 페이지의 큰 제목(h1)으로 쓴다.
        const Title = index === 0 ? 'h1' : 'h2'
        // 배포 주소(base)에서도 보이도록 BASE_URL 을 앞에 붙인다.
        const imageUrl = `${import.meta.env.BASE_URL}${slide.image}`

        return (
          <div
            key={slide.id}
            className={`hero-slide${active ? ' is-active' : ''}`}
            style={{ backgroundImage: `url(${imageUrl})` }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} / ${total}`}
            aria-hidden={!active}
          >
            <div className="hero-inner">
              <Title className="hero-title">{slide.title}</Title>
              <p className="hero-desc">{slide.desc}</p>
              {slide.tab ? (
                <Link to={productsPath(slide.tab)} className="hero-btn">
                  {slide.button}
                </Link>
              ) : (
                <button type="button" className="hero-btn" onClick={scrollToList}>
                  {slide.button}
                </button>
              )}
            </div>
          </div>
        )
      })}

      <button type="button" className="hero-arrow hero-arrow-prev" onClick={goPrev} aria-label="이전 슬라이드">
        ‹
      </button>
      <button type="button" className="hero-arrow hero-arrow-next" onClick={goNext} aria-label="다음 슬라이드">
        ›
      </button>

      <div className="hero-dots">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            className={`hero-dot${index === current ? ' is-active' : ''}`}
            onClick={() => goTo(index)}
            aria-label={`${index + 1}번째 슬라이드 보기`}
            aria-current={index === current ? 'true' : undefined}
          />
        ))}
      </div>
    </section>
  )
}

export default HeroBanner
