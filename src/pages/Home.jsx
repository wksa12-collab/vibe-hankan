import Header from '../components/Header.jsx'
import HeroBanner from '../components/HeroBanner.jsx'
import ProductList from '../components/ProductList.jsx'

function Home() {
  return (
    <>
      <Header />
      <HeroBanner />
      <ProductList />
      <main className="home">
        <p>한칸살림 준비 중</p>
      </main>
    </>
  )
}

export default Home
