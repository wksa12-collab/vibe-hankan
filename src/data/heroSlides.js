// hero slider 3장 문구와 배경 사진
// tab: 버튼을 누르면 상품 목록 화면에서 선택될 tab (productTabs.js 의 id)
// price: 함께 선택될 가격대 (productPrices.js 의 value, 없으면 전체)
// image 는 public/images 안의 경로. 화면에서 배포 주소(base)를 앞에 붙인다.
export const heroSlides = [
  {
    id: 'main',
    title: '천 원부터 채우는 내 방',
    desc: '퇴근길 지하철에서 몇 번만 누르면 살림 끝.',
    button: '상품 보러가기',
    tab: 'all',
    image: 'images/hero/hero-1.png',
  },
  {
    id: 'best',
    title: '이번 주 베스트 상품',
    desc: '수납 바구니부터 극세사 수건까지, 실패 없는 기본템.',
    button: '베스트 구경하기',
    tab: 'best',
    image: 'images/hero/hero-2.png',
  },
  {
    id: 'price',
    title: '천 원이면 충분해',
    desc: '떨어진 생활용품, 천 원 한장으로 부담 없이 채우세요',
    button: '1,000원 코너 가기',
    tab: 'all',
    price: 1000,
    image: 'images/hero/hero-3.png',
  },
]
