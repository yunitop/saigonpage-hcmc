/* Bloom Nail & Spa — demo shop data (fictional example for SaigonPage demo) */
window.SHOP_DATA = {
  slug: 'bloom-nail',
  kind: 'beauty',
  initial: 'B',
  qr: '/assets/qr/qr-bloom-nail.png',
  hero: '/assets/img/cover-bloom.webp',
  name: { ko: '블룸 네일 & 스파', vi: 'Bloom Nail & Spa', en: 'Bloom Nail & Spa' },
  short: { ko: '블룸 네일', vi: 'Bloom Nail', en: 'Bloom Nail' },
  tagline: {
    ko: '호치민 7군 · 네일 · 속눈썹 · 스파',
    vi: 'Quận 7, TP.HCM · Nail · Mi · Spa',
    en: 'District 7, HCMC · Nails · Lashes · Spa'
  },
  desc: {
    ko: '깨끗한 시설, 예약제 운영으로 기다림 없이 시술받으세요. 젤 네일부터 속눈썹까지 한 곳에서.',
    vi: 'Không gian sạch sẽ, làm theo lịch hẹn để bạn không phải chờ. Sơn gel đến nối mi, tất cả trong một tiệm.',
    en: 'Clean studio, appointment-only so you never wait. Gel nails to lashes, all in one place.'
  },
  address: {
    ko: '12 Nguyễn Thị Thập, Quận 7, TP.HCM',
    vi: '12 Nguyễn Thị Thập, Quận 7, TP.HCM',
    en: '12 Nguyễn Thị Thập, District 7, HCMC'
  },
  addressLine: '12 Nguyễn Thị Thập, Quận 7, TP.HCM',
  grab: 'Bloom Nail & Spa — 12 Nguyễn Thị Thập, Quận 7, TP.HCM',
  mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent('12 Nguyễn Thị Thập, Quận 7, Hồ Chí Minh'),
  reviewUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Bloom Nail & Spa 12 Nguyễn Thị Thập Quận 7 Hồ Chí Minh'),
  phone: '+84 28 0000 0000',
  rating: 4.9,
  reviews: 128,
  /* 0 = Sunday */
  open: {
    0: [['10:00', '19:00']],
    1: [['10:00', '20:00']],
    2: [['10:00', '20:00']],
    3: [['10:00', '20:00']],
    4: [['10:00', '20:00']],
    5: [['10:00', '20:00']],
    6: [['10:00', '20:00']]
  },
  lastStart: 60, /* last booking starts 60 min before closing */
  notice: {
    ko: '🎄 크리스마스 주간(12/22–12/28) 젤 네일 + 속눈썹 함께 예약 시 10% 할인 · 12/25는 10:00–16:00 단축 영업',
    vi: '🎄 Tuần Giáng sinh (22–28/12): đặt gel + nối mi cùng lúc giảm 10% · 25/12 mở 10:00–16:00',
    en: '🎄 Christmas week (Dec 22–28): book gel + lashes together for 10% off · Dec 25 open 10:00–16:00'
  },
  categories: [
    { id: 'nail', name: { ko: '네일', vi: 'Nail', en: 'Nail' } },
    { id: 'lash', name: { ko: '속눈썹', vi: 'Mi', en: 'Lashes' } },
    { id: 'care', name: { ko: '케어 · 왁싱', vi: 'Chăm sóc · Waxing', en: 'Care · Waxing' } }
  ],
  items: [
    {
      id: 'gel', cat: 'nail', price: 350000, min: 60,
      name: { ko: '젤 네일', vi: 'Sơn gel', en: 'Gel manicure' },
      desc: { ko: '단단하고 광택 있는 젤 컬러 시술', vi: 'Sơn gel bóng bền màu', en: 'Long-lasting glossy gel colour' }
    },
    {
      id: 'art', cat: 'nail', price: 480000, min: 90,
      name: { ko: '젤 네일 아트', vi: 'Sơn gel nghệ thuật', en: 'Gel nail art' },
      desc: { ko: '플라워·프렌치·커스텀 디자인 아트', vi: 'Hoa, French, thiết kế theo yêu cầu', en: 'Floral, French, custom designs' }
    },
    {
      id: 'pedi', cat: 'nail', price: 320000, min: 50,
      name: { ko: '페디큐어', vi: 'Làm móng chân', en: 'Pedicure' },
      desc: { ko: '스파풋 케어 + 젤 컬러', vi: 'Chăm sóc chân spa + sơn gel', en: 'Spa foot care + gel colour' }
    },
    {
      id: 'refill', cat: 'nail', price: 280000, min: 45,
      name: { ko: '젤 보강 (리필)', vi: 'Sơn bù (refill)', en: 'Gel refill' },
      desc: { ko: '2~3주 지난 gel 위에 보강', vi: 'Phủ bù sau 2–3 tuần', en: 'Fill-in after 2–3 weeks' }
    },
    {
      id: 'lash', cat: 'lash', price: 450000, min: 90,
      name: { ko: '속눈썹 연장', vi: 'Nối mi', en: 'Eyelash extensions' },
      desc: { ko: '자연스러운 볼륨 1:1 · 3~4주 유지', vi: 'Mi tự nhiên 1:1 · giữ 3–4 tuần', en: 'Natural 1:1 volume · lasts 3–4 weeks' }
    },
    {
      id: 'lift', cat: 'lash', price: 380000, min: 60,
      name: { ko: '속눈썹 리프팅', vi: 'Uốn mi', en: 'Lash lift' },
      desc: { ko: '속눈썹을 위로 컬링해 또렷하게', vi: 'Uốn mi cong tự nhiên', en: 'Lifts your natural lashes for an open look' }
    },
    {
      id: 'tint', cat: 'lash', price: 420000, min: 70,
      name: { ko: '속눈썹 펌 · 염색', vi: 'Uốn & nhuộm mi', en: 'Lash perm & tint' },
      desc: { ko: '리프팅 + 염색으로 더 진하고 또렷하게', vi: 'Uốn kết hợp nhuộm mi đậm hơn', en: 'Lift + tint for darker, defined lashes' }
    },
    {
      id: 'wax', cat: 'care', price: 250000, min: 30,
      name: { ko: '얼굴 왁싱', vi: 'Wax lông mặt', en: 'Facial waxing' },
      desc: { ko: '인중·눈썹·턱 깔끔 정리', vi: 'Ria gọn lông mặt, lông mày, cằm', en: 'Upper lip, brows and chin' }
    },
    {
      id: 'hand', cat: 'care', price: 200000, min: 40,
      name: { ko: '스파 핸드 케어', vi: 'Chăm sóc tay spa', en: 'Spa hand care' },
      desc: { ko: '각질 정리 + 보습 마스크', vi: 'Loại bỏ da chết + mask dưỡng ẩm', en: 'Exfoliation + moisturising mask' }
    },
    {
      id: 'callus', cat: 'care', price: 150000, min: 30,
      name: { ko: '발 각질 제거', vi: 'Lấy callus chân', en: 'Callus removal' },
      desc: { ko: '굳은살 부드럽게 정리', vi: 'Làm mềm và sạch chai chân', en: 'Softens and smooths rough heels' }
    }
  ],
  gallery: [
    { img: '/assets/img/nail-pastel.webp', cap: { ko: '파스텔 젤 네일', vi: 'Sơn gel pastel', en: 'Pastel gel nails' } },
    { img: '/assets/img/nail-floral.webp', cap: { ko: '플라워 네일 아트', vi: 'Nail art hoa', en: 'Floral nail art' } },
    { img: '/assets/img/nail-french.webp', cap: { ko: '프렌치 팁', vi: 'French tip', en: 'French tip' } },
    { img: '/assets/img/lash-extensions.webp', cap: { ko: '속눈썹 연장', vi: 'Nối mi', en: 'Lash extensions' } },
    { img: '/assets/img/salon-interior.webp', cap: { ko: '네일 살롱 인테리어', vi: 'Không gian tiệm', en: 'Studio interior' } },
    { img: '/assets/img/spa-hand.webp', cap: { ko: '스파 핸드 케어', vi: 'Chăm sóc tay', en: 'Spa hand care' } }
  ]
};
