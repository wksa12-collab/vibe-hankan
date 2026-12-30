// hero slider 3장 문구와 배경 사진
// tab: 버튼을 누르면 상품 목록 화면에서 선택될 tab (productTabs.js 의 id)
// price: 함께 선택될 가격대 (productPrices.js 의 value, 없으면 전체)
// image 는 public/images 안의 경로. 화면에서 배포 주소(base)를 앞에 붙인다.
export const heroSlides = [
  {
    id: 'main',
    title: '필요한 것만, 천 원부터',
    desc: '수납·주방·욕실·문구 생활잡화를 1,000~5,000원에 팝니다.',
    button: '오늘 필요한 것 찾기',
    tab: 'all',
    image: 'images/hero/hero-1.png',
  },
  {
    id: 'best',
    title: '고르기 어렵다면, 베스트',
    desc: '베스트 상품만 모아 고르는 시간을 줄입니다.',
    button: '베스트에서 고르기',
    tab: 'best',
    image: 'images/hero/hero-2.png',
  },
  {
    id: 'price',
    title: '천 원짜리 생활용품',
    desc: '수세미, 샤워볼, 스프링 노트가 모두 1,000원입니다.',
    button: '1,000원 상품 고르기',
    tab: 'all',
    price: 1000,
    image: 'images/hero/hero-3.png',
  },
]
