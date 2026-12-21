import Header from '../components/Header.jsx'
import HeroBanner from '../components/HeroBanner.jsx'
import CategoryShortcut from '../components/CategoryShortcut.jsx'
import ProductList from '../components/ProductList.jsx'
import UsageGuide from '../components/UsageGuide.jsx'

function Home() {
  return (
    <>
      <Header />
      <HeroBanner />
      <CategoryShortcut />
      <ProductList />
      <UsageGuide />
      <main className="home">
        <p>한칸살림 준비 중</p>
      </main>
    </>
  )
}

export default Home
