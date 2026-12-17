// 가상 상품 데이터 (한 곳에 모아 두고 화면에서 읽어 쓴다)
// image 는 public/images 안의 경로. 화면에서 배포 주소(base)를 앞에 붙인다.
export const products = [
  { id: 1, name: '수납 바구니', category: '수납', price: 2000, image: 'images/temp/temp-basket.svg' },
  { id: 2, name: '머그컵', category: '주방', price: 3000, image: 'images/temp/temp-mug.svg' },
  { id: 3, name: '칫솔꽂이', category: '욕실', price: 2000, image: 'images/temp/temp-toothbrush-holder.svg' },
  { id: 4, name: '스프링 노트', category: '문구', price: 1000, image: 'images/temp/temp-notebook.svg' },
  { id: 5, name: '밀폐용기 3종', category: '주방', price: 5000, image: 'images/temp/temp-container.svg' },
  { id: 6, name: '극세사 수건', category: '욕실', price: 3000, image: 'images/temp/temp-towel.svg' },
]
