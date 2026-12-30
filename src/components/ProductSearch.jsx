import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

// 상품 검색창: 글자를 입력할 때마다 onChange 로 알려 준다.
// 오른쪽 x 버튼은 글자가 있을 때만 보이고, 누르면 한 번에 지운다.
function ProductSearch({ value, onChange }) {
  const inputRef = useRef(null)
  const location = useLocation()

  // GNB 의 검색 아이콘으로 왔으면(focusSearch) 바로 입력할 수 있게 초점을 준다
  useEffect(() => {
    if (location.state?.focusSearch) inputRef.current?.focus()
  }, [location])

  const clear = () => {
    onChange('')
    inputRef.current?.focus()
  }

  return (
    <div className="product-search" role="search">
      <input
        ref={inputRef}
        type="text"
        className="product-search-input"
        placeholder="상품명 검색 (예: 수세미)"
        aria-label="상품명 검색"
        autoComplete="off"
        enterKeyHint="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <button type="button" className="product-search-clear" onClick={clear} aria-label="검색어 지우기">
          ×
        </button>
      )}
    </div>
  )
}

export default ProductSearch
