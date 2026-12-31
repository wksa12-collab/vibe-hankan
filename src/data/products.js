// 지금은 쓰지 않는다. 상품은 Supabase 의 products 표에서 불러온다. (productStore.js)
// 가상 상품 데이터 (한 곳에 모아 두고 화면에서 읽어 쓴다)
// id 는 이미지 파일 이름과 같다. (예: id 'mug' → public/images/products/mug.png)
// image 는 public/images 안의 경로. 화면에서 배포 주소(base)를 앞에 붙인다.
// price: 정가 / salePrice: 할인가(없으면 null) / stock: 재고(0이면 품절)
// description: 한 줄 설명 / isNew: 신상품 / isBest: 베스트
export const products = [
  // 수납
  { id: 'storage-basket', name: '수납 바구니', category: '수납', price: 2000, salePrice: null, stock: 18, image: 'images/products/storage-basket.png', description: '자잘한 살림을 한곳에 모아 두기 좋은 기본 바구니', isNew: false, isBest: true },
  { id: 'drawer-organizer', name: '서랍 정리함', category: '수납', price: 3000, salePrice: null, stock: 24, image: 'images/products/drawer-organizer.png', description: '뒤섞인 서랍 속을 칸칸이 나눠 주는 정리함', isNew: false, isBest: true },
  { id: 'folding-box', name: '접이식 수납함', category: '수납', price: 7000, salePrice: 5000, stock: 8, image: 'images/products/folding-box.png', description: '안 쓸 때는 납작하게 접어 두는 넉넉한 수납함', isNew: true, isBest: false },
  { id: 'hangers', name: '옷걸이 10개', category: '수납', price: 3000, salePrice: 2000, stock: 27, image: 'images/products/hangers.png', description: '좁은 옷장에도 가지런히 걸리는 얇은 옷걸이 묶음', isNew: false, isBest: false },
  { id: 'pouch', name: '정리 파우치', category: '수납', price: 1000, salePrice: null, stock: 15, image: 'images/products/pouch.png', description: '충전기와 화장품을 나눠 담기 좋은 가벼운 파우치', isNew: false, isBest: false },
  { id: 'cable-clip', name: '케이블 클립', category: '수납', price: 1000, salePrice: null, stock: 30, image: 'images/products/cable-clip.png', description: '책상 위 충전선을 깔끔하게 잡아 주는 클립', isNew: true, isBest: false },

  // 주방
  { id: 'mug', name: '머그컵', category: '주방', price: 3000, salePrice: null, stock: 12, image: 'images/products/mug.png', description: '아침 커피부터 밤 우유까지 매일 쓰기 좋은 머그컵', isNew: false, isBest: true },
  { id: 'spatula', name: '실리콘 주걱', category: '주방', price: 2000, salePrice: null, stock: 9, image: 'images/products/spatula.png', description: '그릇에 남은 양념까지 싹 긁어 주는 말랑한 주걱', isNew: false, isBest: false },
  { id: 'food-container', name: '밀폐용기 3종', category: '주방', price: 6000, salePrice: 5000, stock: 21, image: 'images/products/food-container.png', description: '남은 반찬을 크기별로 나눠 담는 밀폐용기 세트', isNew: false, isBest: true },
  { id: 'scrubber', name: '수세미 3개', category: '주방', price: 1000, salePrice: null, stock: 29, image: 'images/products/scrubber.png', description: '하나씩 꺼내 쓰기 좋은 설거지용 수세미 묶음', isNew: false, isBest: false },
  { id: 'measuring-spoon', name: '계량스푼', category: '주방', price: 2000, salePrice: null, stock: 14, image: 'images/products/measuring-spoon.png', description: '요리 초보도 간을 쉽게 맞추는 계량스푼', isNew: true, isBest: false },
  { id: 'glass-cup', name: '유리컵 2개', category: '주방', price: 3000, salePrice: null, stock: 6, image: 'images/products/glass-cup.png', description: '물도 주스도 잘 어울리는 투명한 유리컵 한 쌍', isNew: false, isBest: false },

  // 욕실
  { id: 'toothbrush-holder', name: '칫솔꽂이', category: '욕실', price: 2000, salePrice: null, stock: 17, image: 'images/products/toothbrush-holder.png', description: '세면대 위 칫솔을 단정하게 세워 두는 꽂이', isNew: false, isBest: false },
  { id: 'shower-ball', name: '샤워볼', category: '욕실', price: 1000, salePrice: null, stock: 25, image: 'images/products/shower-ball.png', description: '적은 양의 바디워시로도 거품이 풍성한 샤워볼', isNew: false, isBest: false },
  { id: 'towel', name: '극세사 수건', category: '욕실', price: 4000, salePrice: 3000, stock: 20, image: 'images/products/towel.png', description: '머리 물기를 빠르게 닦아 주는 부드러운 수건', isNew: false, isBest: true },
  { id: 'bath-mat', name: '규조토 발매트', category: '욕실', price: 5000, salePrice: null, stock: 0, image: 'images/products/bath-mat.png', description: '젖은 발로 밟아도 금세 보송해지는 발매트', isNew: false, isBest: false },
  { id: 'dispenser', name: '디스펜서 용기', category: '욕실', price: 2000, salePrice: null, stock: 11, image: 'images/products/dispenser.png', description: '샴푸와 세제를 옮겨 담아 쓰는 펌프 용기', isNew: true, isBest: false },
  { id: 'non-slip-mat', name: '미끄럼방지 매트', category: '욕실', price: 3000, salePrice: null, stock: 7, image: 'images/products/non-slip-mat.png', description: '물기 있는 욕실 바닥에 깔아 두는 매트', isNew: false, isBest: false },

  // 문구
  { id: 'spring-note', name: '스프링 노트', category: '문구', price: 1000, salePrice: null, stock: 28, image: 'images/products/spring-note.png', description: '활짝 펼쳐서 편하게 적는 기본 노트', isNew: false, isBest: true },
  { id: 'gel-pen', name: '젤펜 3색', category: '문구', price: 2000, salePrice: null, stock: 22, image: 'images/products/gel-pen.png', description: '메모와 일정을 색깔별로 나눠 쓰는 젤펜 세트', isNew: true, isBest: false },
  { id: 'sticky-notes', name: '포스트잇 세트', category: '문구', price: 1000, salePrice: null, stock: 26, image: 'images/products/sticky-notes.png', description: '잊기 쉬운 할 일을 적어 붙이는 메모지 세트', isNew: false, isBest: false },
  { id: 'desk-calendar', name: '탁상 달력', category: '문구', price: 4000, salePrice: 3000, stock: 5, image: 'images/products/desk-calendar.png', description: '책상 한쪽에 세워 두고 일정을 챙기는 달력', isNew: false, isBest: false },
  { id: 'pencil-holder', name: '연필꽂이', category: '문구', price: 2000, salePrice: null, stock: 13, image: 'images/products/pencil-holder.png', description: '굴러다니는 펜을 한 통에 모아 주는 꽂이', isNew: false, isBest: false },
  { id: 'masking-tape', name: '마스킹테이프 5종', category: '문구', price: 3000, salePrice: null, stock: 3, image: 'images/products/masking-tape.png', description: '다이어리와 선물 포장을 꾸미기 좋은 테이프 세트', isNew: true, isBest: false },
]
