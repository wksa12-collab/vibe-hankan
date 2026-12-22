// 가상 상품 데이터 (한 곳에 모아 두고 화면에서 읽어 쓴다)
// id 는 이미지 파일 이름과 같다. (예: id 'mug' → public/images/products/mug.png)
// image 는 public/images 안의 경로. 화면에서 배포 주소(base)를 앞에 붙인다.
// salePrice: 할인가(없으면 null) / isNew: 신상품 / isBest: 베스트 / stock: 재고(0이면 품절)
export const products = [
  // 수납
  { id: 'storage-basket', name: '수납 바구니', category: '수납', price: 2000, image: 'images/products/storage-basket.png', salePrice: null, isNew: false, isBest: true, stock: 30 },
  { id: 'drawer-organizer', name: '서랍 정리함', category: '수납', price: 3000, image: 'images/products/drawer-organizer.png', salePrice: 2500, isNew: true, isBest: false, stock: 12 },
  { id: 'folding-box', name: '접이식 수납함', category: '수납', price: 5000, image: 'images/products/folding-box.png', salePrice: 4000, isNew: false, isBest: true, stock: 8 },
  { id: 'hangers', name: '옷걸이 10개', category: '수납', price: 3000, image: 'images/products/hangers.png', salePrice: null, isNew: false, isBest: false, stock: 0 },
  { id: 'pouch', name: '정리 파우치', category: '수납', price: 2000, image: 'images/products/pouch.png', salePrice: null, isNew: true, isBest: false, stock: 20 },
  { id: 'cable-clip', name: '케이블 클립', category: '수납', price: 1000, image: 'images/products/cable-clip.png', salePrice: null, isNew: false, isBest: true, stock: 50 },

  // 주방
  { id: 'mug', name: '머그컵', category: '주방', price: 3000, image: 'images/products/mug.png', salePrice: 2500, isNew: false, isBest: true, stock: 15 },
  { id: 'spatula', name: '실리콘 주걱', category: '주방', price: 2000, image: 'images/products/spatula.png', salePrice: null, isNew: true, isBest: false, stock: 10 },
  { id: 'food-container', name: '밀폐용기 3종', category: '주방', price: 5000, image: 'images/products/food-container.png', salePrice: 4000, isNew: false, isBest: true, stock: 0 },
  { id: 'scrubber', name: '수세미 3개', category: '주방', price: 1000, image: 'images/products/scrubber.png', salePrice: null, isNew: false, isBest: false, stock: 40 },
  { id: 'measuring-spoon', name: '계량스푼', category: '주방', price: 2000, image: 'images/products/measuring-spoon.png', salePrice: null, isNew: true, isBest: false, stock: 9 },
  { id: 'glass-cup', name: '유리컵 2개', category: '주방', price: 4000, image: 'images/products/glass-cup.png', salePrice: 3500, isNew: false, isBest: false, stock: 6 },

  // 욕실
  { id: 'toothbrush-holder', name: '칫솔꽂이', category: '욕실', price: 2000, image: 'images/products/toothbrush-holder.png', salePrice: null, isNew: false, isBest: false, stock: 25 },
  { id: 'shower-ball', name: '샤워볼', category: '욕실', price: 1000, image: 'images/products/shower-ball.png', salePrice: null, isNew: false, isBest: true, stock: 33 },
  { id: 'towel', name: '극세사 수건', category: '욕실', price: 3000, image: 'images/products/towel.png', salePrice: null, isNew: true, isBest: true, stock: 18 },
  { id: 'bath-mat', name: '규조토 발매트', category: '욕실', price: 5000, image: 'images/products/bath-mat.png', salePrice: 4500, isNew: true, isBest: false, stock: 5 },
  { id: 'dispenser', name: '디스펜서 용기', category: '욕실', price: 2000, image: 'images/products/dispenser.png', salePrice: null, isNew: false, isBest: false, stock: 0 },
  { id: 'non-slip-mat', name: '미끄럼방지 매트', category: '욕실', price: 4000, image: 'images/products/non-slip-mat.png', salePrice: null, isNew: false, isBest: false, stock: 14 },

  // 문구
  { id: 'spring-note', name: '스프링 노트', category: '문구', price: 1000, image: 'images/products/spring-note.png', salePrice: null, isNew: false, isBest: true, stock: 60 },
  { id: 'gel-pen', name: '젤펜 3색', category: '문구', price: 2000, image: 'images/products/gel-pen.png', salePrice: null, isNew: true, isBest: false, stock: 22 },
  { id: 'sticky-notes', name: '포스트잇 세트', category: '문구', price: 2000, image: 'images/products/sticky-notes.png', salePrice: 1500, isNew: false, isBest: false, stock: 31 },
  { id: 'desk-calendar', name: '탁상 달력', category: '문구', price: 3000, image: 'images/products/desk-calendar.png', salePrice: null, isNew: true, isBest: false, stock: 0 },
  { id: 'pencil-holder', name: '연필꽂이', category: '문구', price: 2000, image: 'images/products/pencil-holder.png', salePrice: null, isNew: false, isBest: false, stock: 11 },
  { id: 'masking-tape', name: '마스킹테이프 5종', category: '문구', price: 3000, image: 'images/products/masking-tape.png', salePrice: 2500, isNew: false, isBest: true, stock: 19 },
]
