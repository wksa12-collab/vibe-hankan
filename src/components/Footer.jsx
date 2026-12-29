import { Link } from 'react-router-dom'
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

          {/* ② 고객센터: GNB 의 '고객센터'를 누르면 id 로 찾아 이 위치로 온다 */}
          <div id="customer-center" className="footer-col">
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

        {/* 관리자 화면으로 이동 */}
        <div className="footer-bottom">
          <Link to="/admin" className="footer-admin">
            관리자
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
