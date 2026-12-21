/* Hanseong Charcoal BBQ — demo shop data (fictional example for SaigonPage demo) */
window.SHOP_DATA = {
  slug: 'hanseong-bbq',
  kind: 'bbq',
  initial: 'H',
  qr: '/assets/qr/qr-hanseong-bbq.png',
  hero: '/assets/img/cover-bbq.webp',
  name: { ko: '한성 숯불갈비', vi: 'Hanseong BBQ', en: 'Hanseong Charcoal BBQ' },
  short: { ko: '한성 숯불갈비', vi: 'Hanseong BBQ', en: 'Hanseong BBQ' },
  tagline: {
    ko: '호치민 1군 · 참숯 돼지 · 한우 갈비',
    vi: 'Quận 1, TP.HCM · Thịt nướng than hoa · Sườn bò Hàn',
    en: 'District 1, HCMC · Charcoal-grilled pork & Hanwoo'
  },
  desc: {
    ko: '참숯에 구워 내는 생삼겹살과 한우 갈비, 점심·저녁 모두 영업합니다. 단체 룸 완비.',
    vi: 'Ba chỉ tươi và sườn bò Hàn nướng than hoa, mở cả trưa và tối. Có phòng riêng cho nhóm.',
    en: 'Fresh pork belly and Hanwoo ribs over real charcoal, open for lunch and dinner. Private rooms available.'
  },
  address: {
    ko: '45 Lê Thánh Tôn, Quận 1, TP.HCM',
    vi: '45 Lê Thánh Tôn, Quận 1, TP.HCM',
    en: '45 Lê Thánh Tôn, District 1, HCMC'
  },
  addressLine: '45 Lê Thánh Tôn, Quận 1, TP.HCM',
  grab: 'Hanseong Charcoal BBQ — 45 Lê Thánh Tôn, Quận 1, TP.HCM',
  mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent('45 Lê Thánh Tôn, Quận 1, Hồ Chí Minh'),
  reviewUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Hanseong Charcoal BBQ 45 Le Thanh Ton Quan 1 Ho Chi Minh'),
  phone: '+84 28 0000 0001',
  rating: 4.8,
  reviews: 214,
  /* 0 = Sunday — lunch 11:00–14:00, dinner 17:00–23:00 */
  open: {
    0: [['11:00', '14:00'], ['17:00', '23:00']],
    1: [['11:00', '14:00'], ['17:00', '23:00']],
    2: [['11:00', '14:00'], ['17:00', '23:00']],
    3: [['11:00', '14:00'], ['17:00', '23:00']],
    4: [['11:00', '14:00'], ['17:00', '23:00']],
    5: [['11:00', '14:00'], ['17:00', '23:00']],
    6: [['11:00', '14:00'], ['17:00', '23:00']]
  },
  lastStart: 30,
  notice: {
    ko: '🔥 연말 회식 시즌 — 룸 B(6~12인) 예약 시 계란찜 · 음료 서비스 · 12/31은 17:00부터 영업',
    vi: '🔥 Mùa tiệc cuối năm — đặt phòng B (6–12 khách) tặng trứng hấp & nước ngọt · 31/12 mở từ 17:00',
    en: '🔥 Year-end party season — book Room B (6–12) for free steamed egg & drinks · Dec 31 open from 17:00'
  },
  categories: [
    { id: 'grill', name: { ko: '구이', vi: 'Nướng', en: 'Grilled' } },
    { id: 'meal', name: { ko: '식사', vi: 'Món ăn', en: 'Meals' } },
    { id: 'side', name: { ko: '사이드', vi: 'Món phụ', en: 'Sides' } },
    { id: 'drink', name: { ko: '주류 · 음료', vi: 'Đồ uống', en: 'Drinks' } }
  ],
  items: [
    {
      id: 'samgyeopsal', cat: 'grill', price: 220000,
      name: { ko: '생삼겹살', vi: 'Ba chỉ heo tươi', en: 'Fresh pork belly' },
      desc: { ko: '200g · 참숯 구이', vi: '200g · nướng than hoa', en: '200g · charcoal grilled' }
    },
    {
      id: 'moksal', cat: 'grill', price: 220000,
      name: { ko: '목살', vi: 'Thịt vai heo', en: 'Pork shoulder' },
      desc: { ko: '200g · 담백한 부위', vi: '200g · thịt vai mềm', en: '200g · leaner cut' }
    },
    {
      id: 'hanwoo', cat: 'grill', price: 650000,
      name: { ko: '한우 등심', vi: 'Thăn bò Hàn Quốc', en: 'Hanwoo ribeye' },
      desc: { ko: '200g · 1++ 등급', vi: '200g · hạng 1++', en: '200g · 1++ grade' }
    },
    {
      id: 'galbi', cat: 'grill', price: 780000,
      name: { ko: '한우 갈비', vi: 'Sườn bò Hàn Quốc', en: 'Hanwoo short ribs' },
      desc: { ko: '250g · 양념 참숯 구이', vi: '250g · ướp gia vị nướng than', en: '250g · marinated, charcoal grilled' }
    },
    {
      id: 'spicy', cat: 'grill', price: 280000,
      name: { ko: '매운 돼지갈비', vi: 'Sườn heo cay', en: 'Spicy pork ribs' },
      desc: { ko: '250g · 매콤 양념', vi: '250g · sốt cay', en: '250g · spicy marinade' }
    },
    {
      id: 'naengmyeon', cat: 'meal', price: 120000,
      name: { ko: '물냉면', vi: 'Mì lạnh nước', en: 'Cold noodles (mul naengmyeon)' },
      desc: { ko: '1인분 · 시원한 육수', vi: '1 phần · nước dùng mát', en: 'per bowl · icy broth' }
    },
    {
      id: 'bibim', cat: 'meal', price: 120000,
      name: { ko: '비빔냉면', vi: 'Mì lạnh trộn', en: 'Spicy cold noodles' },
      desc: { ko: '1인분 · 매콤 양념장', vi: '1 phần · sốt trộn cay', en: 'per bowl · spicy sauce' }
    },
    {
      id: 'doenjang', cat: 'meal', price: 150000,
      name: { ko: '된장찌개', vi: 'Canh đậu tương', en: 'Soybean paste stew' },
      desc: { ko: '2~3인 · 구이와 함께', vi: '2–3 người · ăn kèm thịt nướng', en: 'for 2–3 · great with grilled meat' }
    },
    {
      id: 'kimchi', cat: 'meal', price: 160000,
      name: { ko: '김치찌개', vi: 'Canh kim chi', en: 'Kimchi stew' },
      desc: { ko: '2~3인 · 돼지고기 듬뿍', vi: '2–3 người · nhiều thịt heo', en: 'for 2–3 · loaded with pork' }
    },
    {
      id: 'rice', cat: 'meal', price: 20000,
      name: { ko: '공기밥', vi: 'Cơm trắng', en: 'Steamed rice' },
      desc: { ko: '1공기', vi: '1 bát', en: 'per bowl' }
    },
    {
      id: 'egg', cat: 'side', price: 80000,
      name: { ko: '계란찜', vi: 'Trứng hấp', en: 'Steamed egg' },
      desc: { ko: '뚝배기 계란찜', vi: 'Trứng hấp nồi đất', en: 'In an earthenware pot' }
    },
    {
      id: 'roll', cat: 'side', price: 120000,
      name: { ko: '치즈 계란말이', vi: 'Trứng cuộn phô mai', en: 'Cheese rolled omelette' },
      desc: { ko: '쭉 늘어나는 치즈', vi: 'Phô mai kéo sợi', en: 'With stretchy cheese' }
    },
    {
      id: 'onion', cat: 'side', price: 50000,
      name: { ko: '파절이', vi: 'Hành trộn', en: 'Green onion salad' },
      desc: { ko: '고기와 함께', vi: 'Ăn kèm thịt nướng', en: 'Perfect with grilled meat' }
    },
    {
      id: 'soju', cat: 'drink', price: 140000,
      name: { ko: '소주', vi: 'Soju', en: 'Soju' },
      desc: { ko: '참이슬 / 처음처럼', vi: 'Chamisul / Chum-Churum', en: 'Chamisul / Chum-Churum' }
    },
    {
      id: 'beer', cat: 'drink', price: 110000,
      name: { ko: '생맥주 500ml', vi: 'Bia tươi 500ml', en: 'Draft beer 500ml' },
      desc: { ko: '시원한 생맥주', vi: 'Bia tươi mát lạnh', en: 'Ice-cold draft' }
    },
    {
      id: 'soda', cat: 'drink', price: 35000,
      name: { ko: '음료', vi: 'Nước ngọt', en: 'Soft drink' },
      desc: { ko: '콜라 · 사이다', vi: 'Coca · Sprite', en: 'Cola · Sprite' }
    },
    {
      id: 'bokbunja', cat: 'drink', price: 320000,
      name: { ko: '복분자', vi: 'Rượu phúc bồn tử', en: 'Bokbunja berry wine' },
      desc: { ko: '달콤한 과실주', vi: 'Rượu trái cây ngọt', en: 'Sweet berry wine' }
    }
  ],
  seats: [
    { id: 'hall', min: 1, max: 5, name: { ko: '홀 테이블', vi: 'Bàn sảnh chính', en: 'Main hall table' } },
    { id: 'roomA', min: 2, max: 4, name: { ko: '룸 A', vi: 'Phòng A', en: 'Room A' } },
    { id: 'roomB', min: 6, max: 12, name: { ko: '룸 B', vi: 'Phòng B', en: 'Room B' } }
  ],
  gallery: [
    { img: '/assets/img/galbi.webp', cap: { ko: '참숯 한우 갈비', vi: 'Sườn bò nướng than', en: 'Charcoal-grilled Hanwoo ribs' } },
    { img: '/assets/img/pork-belly.webp', cap: { ko: '생삼겹살', vi: 'Ba chỉ heo tươi', en: 'Fresh pork belly' } },
    { img: '/assets/img/table-spread.webp', cap: { ko: '상차림 한 상', vi: 'Bàn ăn đầy đủ', en: 'Full table spread' } },
    { img: '/assets/img/naengmyeon.webp', cap: { ko: '물냉면', vi: 'Mì lạnh nước', en: 'Cold noodles' } },
    { img: '/assets/img/bbq-interior.webp', cap: { ko: '매장 내부', vi: 'Không gian quán', en: 'Dining room' } },
    { img: '/assets/img/room-b.webp', cap: { ko: '룸 B 단체석', vi: 'Phòng B cho nhóm', en: 'Room B group seating' } }
  ]
};
