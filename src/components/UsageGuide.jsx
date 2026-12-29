import { guideSteps } from '../data/guideSteps.js'
import '../styles/guide.css'

// 두 번째 콘텐츠 영역: 이용 안내 3단계
function UsageGuide() {
  return (
    <section className="usage-guide" aria-labelledby="usage-guide-title">
      <div className="usage-guide-inner">
        <h2 id="usage-guide-title" className="usage-guide-title">
          이용 안내
        </h2>
        <ol className="guide-steps">
          {guideSteps.map((step, index) => (
            <li key={step.id} className="guide-step">
              <span className="guide-step-num">{index + 1}</span>
              <h3 className="guide-step-title">{step.title}</h3>
              <p className="guide-step-desc">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default UsageGuide
