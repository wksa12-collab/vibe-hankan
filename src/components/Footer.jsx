import { shopName, customerCenter, guideLinks } from '../data/footer.js'
import '../styles/footer.css'

// 모든 화면 맨 아래 footer: ① 상호와 저작권 ② 고객센터 ③ 이용 안내
function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-cols">
          {/* ① 상호와 저작권 */}
          <div className="footer-col">
            <p className="footer-logo">{shopName}</p>
            <p className="footer-text">
              © {year} {shopName}. All rights reserved.
            </p>
          </div>

          {/* ② 고객센터 */}
          <div className="footer-col">
            <h2 className="footer-heading">고객센터</h2>
            <p className="footer-phone">{customerCenter.phone}</p>
            <p className="footer-text">{customerCenter.hours}</p>
            <p className="footer-text">{customerCenter.email}</p>
          </div>

          {/* ③ 이용 안내: 글자만, 링크 없음 */}
          <div className="footer-col">
            <h2 className="footer-heading">이용 안내</h2>
            <ul className="footer-list">
              {guideLinks.map((name) => (
                <li key={name} className="footer-text">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 관리자: 아직 화면이 없어서 눌러도 이동하지 않는 버튼 */}
        <div className="footer-bottom">
          <button type="button" className="footer-admin">
            관리자
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
