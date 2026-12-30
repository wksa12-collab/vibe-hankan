import '../styles/simple-page.css'

// 아직 내용이 없는 화면: 제목 + '아직 준비 중인 화면입니다.'
// 화면을 실제로 만들 때 src/pages 의 그 파일에서 이 부품을 빼고 내용을 넣는다.
function PreparingPage({ title }) {
  return (
    <main className="simple-page">
      <h1 className="simple-page-title">{title}</h1>
      <p className="simple-page-text">아직 준비 중인 화면입니다.</p>
    </main>
  )
}

export default PreparingPage
