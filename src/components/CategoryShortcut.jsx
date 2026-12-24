import { Link } from 'react-router-dom'
import { categories } from '../data/categories.js'
import { productsPath } from '../data/productTabs.js'
import '../styles/category.css'

// 카테고리 아이콘: 외부 아이콘 서비스 없이 간단한 SVG 로 직접 그림
// (상품 임시 그림의 카테고리 아이콘과 같은 모양)
function CategoryIcon({ id }) {
  const common = {
    fill: '#fff',
    stroke: 'currentColor',
    strokeWidth: 3,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }

  if (id === 'storage') {
    return (
      <svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true">
        <rect x="9" y="17" width="30" height="21" rx="3" {...common} />
        <rect x="7" y="12" width="34" height="7" rx="2" fill="currentColor" />
        <line x1="20" y1="25" x2="28" y2="25" {...common} />
      </svg>
    )
  }
  if (id === 'kitchen') {
    return (
      <svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true">
        <rect x="10" y="16" width="22" height="24" rx="4" {...common} />
        <path d="M32 21h3a5 5 0 0 1 0 10h-3" {...common} fill="none" />
        <path d="M16 12q2-3 0-6M21 12q2-3 0-6M26 12q2-3 0-6" {...common} fill="none" />
      </svg>
    )
  }
  if (id === 'bath') {
    return (
      <svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true">
        <path d="M24 7S12 21 12 28a12 12 0 0 0 24 0C36 21 24 7 24 7z" {...common} />
        <path d="M19 29a6 6 0 0 0 5 6" {...common} fill="none" />
      </svg>
    )
  }
  // stationery
  return (
    <svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true">
      <g transform="rotate(-35 24 24)">
        <rect x="19" y="5" width="10" height="28" rx="1.5" {...common} />
        <path d="M19 33l5 9 5-9z" {...common} />
        <rect x="19" y="5" width="10" height="6" rx="1.5" fill="currentColor" />
      </g>
    </svg>
  )
}

// 카테고리 바로가기: 누르면 그 카테고리 tab 이 선택된 상품 목록 화면으로 이동한다
function CategoryShortcut() {
  return (
    <section className="category-shortcut" aria-label="카테고리 바로가기">
      <ul className="shortcut-list">
        {categories.map((cat) => (
          <li key={cat.id}>
            <Link to={productsPath(cat.id)} className="shortcut-btn">
              <span
                className="shortcut-icon"
                style={{ backgroundColor: cat.bg, color: cat.color }}
              >
                <CategoryIcon id={cat.id} />
              </span>
              <span className="shortcut-name">{cat.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default CategoryShortcut
