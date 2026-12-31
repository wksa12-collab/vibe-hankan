-- 전체를 한 묶음으로 실행한다 (중간에 오류가 나면 아무것도 바뀌지 않는다)
begin;

-- 이미 products 표가 있으면 지운다 (표 안의 데이터와 규칙도 함께 지워진다)
drop table if exists public.products;

-- 상품을 담을 products 표를 만든다
create table public.products (
  id text primary key,
  name text not null,
  category text not null,
  price integer not null,
  sale_price integer,
  stock integer not null check (stock >= 0),
  image text not null,
  description text not null,
  is_new boolean not null,
  is_best boolean not null,
  sort_order integer not null
);

-- src/data/products.js 의 상품 24개를 적힌 순서대로 넣는다
insert into public.products
  (id, name, category, price, sale_price, stock, image, description, is_new, is_best, sort_order)
values
  ('storage-basket', '수납 바구니', '수납', 2000, null, 18, 'images/products/storage-basket.png', '자잘한 살림을 한곳에 모아 두기 좋은 기본 바구니', false, true, 1),
  ('drawer-organizer', '서랍 정리함', '수납', 3000, null, 24, 'images/products/drawer-organizer.png', '뒤섞인 서랍 속을 칸칸이 나눠 주는 정리함', false, true, 2),
  ('folding-box', '접이식 수납함', '수납', 7000, 5000, 8, 'images/products/folding-box.png', '안 쓸 때는 납작하게 접어 두는 넉넉한 수납함', true, false, 3),
  ('hangers', '옷걸이 10개', '수납', 3000, 2000, 27, 'images/products/hangers.png', '좁은 옷장에도 가지런히 걸리는 얇은 옷걸이 묶음', false, false, 4),
  ('pouch', '정리 파우치', '수납', 1000, null, 15, 'images/products/pouch.png', '충전기와 화장품을 나눠 담기 좋은 가벼운 파우치', false, false, 5),
  ('cable-clip', '케이블 클립', '수납', 1000, null, 30, 'images/products/cable-clip.png', '책상 위 충전선을 깔끔하게 잡아 주는 클립', true, false, 6),
  ('mug', '머그컵', '주방', 3000, null, 12, 'images/products/mug.png', '아침 커피부터 밤 우유까지 매일 쓰기 좋은 머그컵', false, true, 7),
  ('spatula', '실리콘 주걱', '주방', 2000, null, 9, 'images/products/spatula.png', '그릇에 남은 양념까지 싹 긁어 주는 말랑한 주걱', false, false, 8),
  ('food-container', '밀폐용기 3종', '주방', 6000, 5000, 21, 'images/products/food-container.png', '남은 반찬을 크기별로 나눠 담는 밀폐용기 세트', false, true, 9),
  ('scrubber', '수세미 3개', '주방', 1000, null, 29, 'images/products/scrubber.png', '하나씩 꺼내 쓰기 좋은 설거지용 수세미 묶음', false, false, 10),
  ('measuring-spoon', '계량스푼', '주방', 2000, null, 14, 'images/products/measuring-spoon.png', '요리 초보도 간을 쉽게 맞추는 계량스푼', true, false, 11),
  ('glass-cup', '유리컵 2개', '주방', 3000, null, 6, 'images/products/glass-cup.png', '물도 주스도 잘 어울리는 투명한 유리컵 한 쌍', false, false, 12),
  ('toothbrush-holder', '칫솔꽂이', '욕실', 2000, null, 17, 'images/products/toothbrush-holder.png', '세면대 위 칫솔을 단정하게 세워 두는 꽂이', false, false, 13),
  ('shower-ball', '샤워볼', '욕실', 1000, null, 25, 'images/products/shower-ball.png', '적은 양의 바디워시로도 거품이 풍성한 샤워볼', false, false, 14),
  ('towel', '극세사 수건', '욕실', 4000, 3000, 20, 'images/products/towel.png', '머리 물기를 빠르게 닦아 주는 부드러운 수건', false, true, 15),
  ('bath-mat', '규조토 발매트', '욕실', 5000, null, 0, 'images/products/bath-mat.png', '젖은 발로 밟아도 금세 보송해지는 발매트', false, false, 16),
  ('dispenser', '디스펜서 용기', '욕실', 2000, null, 11, 'images/products/dispenser.png', '샴푸와 세제를 옮겨 담아 쓰는 펌프 용기', true, false, 17),
  ('non-slip-mat', '미끄럼방지 매트', '욕실', 3000, null, 7, 'images/products/non-slip-mat.png', '물기 있는 욕실 바닥에 깔아 두는 매트', false, false, 18),
  ('spring-note', '스프링 노트', '문구', 1000, null, 28, 'images/products/spring-note.png', '활짝 펼쳐서 편하게 적는 기본 노트', false, true, 19),
  ('gel-pen', '젤펜 3색', '문구', 2000, null, 22, 'images/products/gel-pen.png', '메모와 일정을 색깔별로 나눠 쓰는 젤펜 세트', true, false, 20),
  ('sticky-notes', '포스트잇 세트', '문구', 1000, null, 26, 'images/products/sticky-notes.png', '잊기 쉬운 할 일을 적어 붙이는 메모지 세트', false, false, 21),
  ('desk-calendar', '탁상 달력', '문구', 4000, 3000, 5, 'images/products/desk-calendar.png', '책상 한쪽에 세워 두고 일정을 챙기는 달력', false, false, 22),
  ('pencil-holder', '연필꽂이', '문구', 2000, null, 13, 'images/products/pencil-holder.png', '굴러다니는 펜을 한 통에 모아 주는 꽂이', false, false, 23),
  ('masking-tape', '마스킹테이프 5종', '문구', 3000, null, 3, 'images/products/masking-tape.png', '다이어리와 선물 포장을 꾸미기 좋은 테이프 세트', true, false, 24);

-- 줄마다 권한을 확인하는 RLS 를 켠다
alter table public.products enable row level security;

-- 누구나 상품을 '보기'만 할 수 있는 규칙을 만든다 (추가·수정·삭제 규칙은 없다)
create policy "누구나 상품 보기"
on public.products
for select
to anon, authenticated
using (true);

-- 자동으로 붙었을 수 있는 권한을 모두 거둔다 (아래에서 '보기'만 남기기 위해)
revoke all on table public.products from anon, authenticated;

-- Data API 에서 anon(비로그인)과 authenticated(로그인)에게 보기(select)만 허락한다
grant select on table public.products to anon, authenticated;

-- 여기까지 모두 성공하면 확정한다
commit;
