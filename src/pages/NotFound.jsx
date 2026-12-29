import { Link } from 'react-router-dom'
import '../styles/simple-page.css'

// 없는 주소로 들어왔을 때 보이는 화면
function NotFound() {
  return (
    <main className="simple-page">
      <h1 className="simple-page-title">페이지를 찾을 수 없습니다</h1>
      <Link to="/" className="simple-page-btn">메인으로 가기</Link>
    </main>
  )
}

export default NotFound
