/* SaigonPage by DESIGNGAGE — live demo shop page engine (vanilla JS, no dependencies) */
(function () {
  'use strict';
  var S = window.SHOP_DATA;
  if (!S) return;

  var CONTACT = {
    gmail: 'yunitop@gmail.com',
    zaloIntl: '84902752485',
    zaloUrl: 'https://zalo.me/84902752485',
    kakaoId: 'yunitop30',
    kakaoUrl: 'https://pf.kakao.com/_cxlxibX/chat'
  };
  var LS_LANG = 'sp_lang';
  var LS_NOTICE = 'sp_notice_' + S.slug;
  var LS_BOOKED = 'sp_demo_booked_' + S.slug;

  var ICON = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.6 3.8l3.1.6c.5.1.9.5 1 1l.6 2.6c.1.5-.1 1-.5 1.3L9.2 10.5a13 13 0 0 0 4.3 4.3l1.2-1.6c.4-.4.9-.6 1.4-.5l2.6.6c.5.1.9.5 1 1l.6 3.1c.1.6-.3 1.2-1 1.3-6.6 1.3-14.6-6.7-13.3-13.3.1-.7.7-1.1 1.3-1z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>'
  };

  var T = {
    ko: {
      noticeLabel: '공지', noticeClose: '공지 닫기',
      ctaBook: '30초 예약하기', ctaDirections: '구글맵 길찾기', ctaGrab: '그랩 주소 복사',
      reviews: 'Google 리뷰 {n}개',
      lblTodayHours: '오늘 영업시간', lblAddress: '주소', lblPhone: '전화', closedToday: '오늘 휴무',
      secMenuKicker: 'MENU & PRICES', secMenuTitle: '메뉴 · 가격표', secMenuSub: '카테고리를 눌러 메뉴와 가격을 확인하세요. 가격은 베트남 동(₫) 기준입니다.',
      catAll: '전체', bookThis: '이 메뉴로 예약', minutes: '{n}분',
      secGalleryKicker: 'GALLERY', secGalleryTitle: '사진 갤러리', secGallerySub: '사진을 누르면 크게 볼 수 있어요.',
      secBookKicker: 'BOOKING', secBookTitle: '30초 예약 · 문의', secBookSub: '필요한 것만 고르고 아래 버튼을 누르면 카톡 · Zalo · Gmail로 바로 전달됩니다.',
      bookStepsBook: '① 메뉴·시술 ② 날짜·시간 ③ 연락처', bookStepsBbq: '① 인원·좌석 ② 날짜·시간 ③ 연락처', bookStepsAsk: '① 연락처 ② 문의 내용',
      modeBook: '예약', modeAsk: '문의',
      lblService: '시술 선택', phService: '시술을 선택해 주세요', lblPeople: '인원', lblSeat: '좌석', lblDate: '날짜', lblTime: '시간',
      lblName: '성함', phName: '홍길동', lblContact: '연락처', phContact: '전화번호 또는 카톡·Zalo ID',
      lblNote: '요청사항 (선택)', phNoteBloom: '원하는 디자인·컬러, 알러지 등', phNoteBbq: '생일, 조용한 자리, 유아 의자 등',
      lblMessage: '문의 내용', phMessage: '궁금한 점을 적어 주세요',
      today: '오늘', tomorrow: '내일', days: ['일', '월', '화', '수', '목', '금', '토'],
      slotFull: '마감', legendAvail: '예약 가능', legendSelected: '선택', legendFull: '마감',
      slotsNote: '지난 시간과 이미 예약된 시간대는 자동으로 마감됩니다. (옵션: 캘린더 시간대 마감)',
      noSlotsToday: '이 날짜에는 남은 시간대가 없어요. 다른 날짜를 골라 주세요.',
      lunch: '점심', dinner: '저녁', peopleUnit: '{n}명', seatHint: '6인 이상은 룸 B로 안내됩니다', closedDay: '휴무',
      btnReview: '예약 내용 확인 →', btnReviewAsk: '문의 내용 확인 →',
      errService: '시술을 선택해 주세요.', errSlot: '날짜와 시간을 선택해 주세요.', errName: '성함을 입력해 주세요.', errContact: '연락처를 입력해 주세요.', errMessage: '문의 내용을 입력해 주세요.',
      summaryTitle: '보낼 내용', summaryHint: '아래 버튼 중 하나를 누르면 내용이 복사되고 해당 앱이 열립니다.',
      sendKakao: '카톡으로 보내기', sendZalo: 'Zalo로 보내기', sendGmail: 'Gmail로 보내기',
      editBtn: '다시 수정', copyBtn: '내용 복사', copiedBtn: '복사됨 ✓',
      demoRoute: '데모라서 예약·문의는 SaigonPage 담당자(yunitop30 · 090.275.2485 · yunitop@gmail.com)에게 전달됩니다. 실제 가게 페이지에서는 사장님의 카톡·Zalo·Gmail로 바로 전송됩니다.',
      toastCopy: '내용을 복사했어요. 열린 창에 붙여넣고 전송을 눌러 주세요.', toastGmail: 'Gmail 작성 창을 열었어요. 확인 후 전송을 눌러 주세요.', toastPopup: '새 창이 차단됐다면 주소창에서 팝업을 허용해 주세요.',
      grabToast: '그랩에 붙여넣을 주소를 복사했어요.',
      msgHeadBook: '【SaigonPage 데모 예약 — {shop}】', msgHeadAsk: '【SaigonPage 데모 문의 — {shop}】',
      msgService: '시술', msgWhen: '일시', msgPeople: '인원', msgSeat: '좌석', msgName: '성함', msgContact: '연락처', msgNote: '요청', msgInquiry: '문의',
      mailSubjectBook: 'SaigonPage 데모 예약', mailSubjectAsk: 'SaigonPage 데모 문의',
      methodKakao: '카톡', methodZalo: 'Zalo', methodPhone: '전화',
      secLocKicker: 'LOCATION & HOURS', secLocTitle: '위치 · 영업시간', secLocSub: '구글맵 길찾기, 그랩 주소 복사, 오늘 영업 상태까지 한 번에.',
      lblHours: '영업시간', barMap: '지도', barGrab: '그랩 복사',
      secQrKicker: 'QR & REVIEW', secQrTitle: '매장 전용 QR · 구글 리뷰', secQrSub: '테이블·계산대·인스타에 걸어두는 가게 전용 QR과 리뷰 버튼.',
      qrNote: '이 QR을 테이블, 계산대, 인스타 프로필에 걸어두세요. 손님이 스캔하면 이 페이지가 바로 열립니다.',
      qrDownload: 'QR 이미지 다운로드 (PNG)', qrDemoNote: '데모에서는 QR이 이 데모 페이지 주소로 연결됩니다.',
      reviewBtn: '구글 리뷰 남기기', reviewNote: '실제 가게 페이지에서는 가게의 구글 비즈니스 프로필 리뷰 링크로 연결됩니다.',
      mapArtAria: '약도', lightboxClose: '닫기',
      footerMade: 'SaigonPage by DESIGNGAGE가 만든 데모 페이지입니다. 실제 가게에서는 사장님 이름·로고·사진·채널로 바뀝니다.',
      footerCta: '이런 페이지가 필요하세요? 30초 제작 신청 →', footBack: 'SaigonPage 소개로',
      demoWord: 'SaigonPage 데모'
    },
    vi: {
      noticeLabel: 'Thông báo', noticeClose: 'Đóng thông báo',
      ctaBook: 'Đặt lịch 30 giây', ctaDirections: 'Chỉ đường Google Maps', ctaGrab: 'Sao chép địa chỉ Grab',
      reviews: '{n} đánh giá Google',
      lblTodayHours: 'Giờ mở hôm nay', lblAddress: 'Địa chỉ', lblPhone: 'Điện thoại', closedToday: 'Hôm nay nghỉ',
      secMenuKicker: 'MENU & PRICES', secMenuTitle: 'Thực đơn · Bảng giá', secMenuSub: 'Chạm danh mục để xem món và giá. Giá tính bằng VND (₫).',
      catAll: 'Tất cả', bookThis: 'Đặt dịch vụ này', minutes: '{n} phút',
      secGalleryKicker: 'GALLERY', secGalleryTitle: 'Thư viện ảnh', secGallerySub: 'Chạm vào ảnh để xem lớn.',
      secBookKicker: 'BOOKING', secBookTitle: 'Đặt lịch · Hỏi đáp 30 giây', secBookSub: 'Chọn những gì cần rồi bấm nút bên dưới — nội dung gửi ngay qua KakaoTalk · Zalo · Gmail.',
      bookStepsBook: '① Dịch vụ ② Ngày · giờ ③ Liên hệ', bookStepsBbq: '① Số khách · chỗ ngồi ② Ngày · giờ ③ Liên hệ', bookStepsAsk: '① Liên hệ ② Nội dung',
      modeBook: 'Đặt lịch', modeAsk: 'Hỏi đáp',
      lblService: 'Chọn dịch vụ', phService: 'Chọn một dịch vụ', lblPeople: 'Số khách', lblSeat: 'Chỗ ngồi', lblDate: 'Ngày', lblTime: 'Giờ',
      lblName: 'Họ tên', phName: 'Nguyễn Văn A', lblContact: 'Liên hệ', phContact: 'SĐT hoặc KakaoTalk / Zalo',
      lblNote: 'Ghi chú (tùy chọn)', phNoteBloom: 'Mẫu, màu, dị ứng…', phNoteBbq: 'Sinh nhật, chỗ yên tĩnh, ghế em bé…',
      lblMessage: 'Nội dung', phMessage: 'Bạn muốn hỏi gì?',
      today: 'Hôm nay', tomorrow: 'Mai', days: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
      slotFull: 'Hết', legendAvail: 'Còn trống', legendSelected: 'Đã chọn', legendFull: 'Hết chỗ',
      slotsNote: 'Khung giờ đã qua hoặc đã có người đặt sẽ tự động khóa. (Tùy chọn: khóa khung giờ trên lịch)',
      noSlotsToday: 'Ngày này không còn khung giờ. Hãy chọn ngày khác.',
      lunch: 'Trưa', dinner: 'Tối', peopleUnit: '{n} khách', seatHint: 'Từ 6 khách sẽ được xếp phòng B', closedDay: 'Nghỉ',
      btnReview: 'Xem lại nội dung →', btnReviewAsk: 'Xem lại nội dung →',
      errService: 'Vui lòng chọn dịch vụ.', errSlot: 'Vui lòng chọn ngày và giờ.', errName: 'Vui lòng nhập họ tên.', errContact: 'Vui lòng nhập thông tin liên hệ.', errMessage: 'Vui lòng nhập nội dung.',
      summaryTitle: 'Nội dung gửi', summaryHint: 'Chạm một kênh bên dưới — nội dung được sao chép và ứng dụng mở ra.',
      sendKakao: 'Gửi qua KakaoTalk', sendZalo: 'Gửi qua Zalo', sendGmail: 'Gửi qua Gmail',
      editBtn: 'Sửa lại', copyBtn: 'Sao chép', copiedBtn: 'Đã sao chép ✓',
      demoRoute: 'Đây là bản demo nên nội dung được gửi đến SaigonPage (yunitop30 · 090.275.2485 · yunitop@gmail.com). Trên trang thật, nội dung gửi thẳng đến kênh KakaoTalk · Zalo · Gmail của tiệm.',
      toastCopy: 'Đã sao chép. Dán vào cửa sổ vừa mở và bấm gửi nhé.', toastGmail: 'Đã mở Gmail với nội dung điền sẵn. Kiểm tra rồi bấm gửi.', toastPopup: 'Nếu cửa sổ mới không mở, hãy cho phép tiện ích bật lên (pop-up).',
      grabToast: 'Đã sao chép địa chỉ để dán vào Grab.',
      msgHeadBook: '【SaigonPage — Đặt lịch demo — {shop}】', msgHeadAsk: '【SaigonPage — Hỏi đáp demo — {shop}】',
      msgService: 'Dịch vụ', msgWhen: 'Thời gian', msgPeople: 'Số khách', msgSeat: 'Chỗ ngồi', msgName: 'Họ tên', msgContact: 'Liên hệ', msgNote: 'Ghi chú', msgInquiry: 'Nội dung',
      mailSubjectBook: 'SaigonPage — Đặt lịch demo', mailSubjectAsk: 'SaigonPage — Hỏi đáp demo',
      methodKakao: 'KakaoTalk', methodZalo: 'Zalo', methodPhone: 'Điện thoại',
      secLocKicker: 'LOCATION & HOURS', secLocTitle: 'Vị trí · Giờ mở cửa', secLocSub: 'Chỉ đường Google Maps, sao chép địa chỉ Grab và trạng thái mở cửa hôm nay.',
      lblHours: 'Giờ mở cửa', barMap: 'Bản đồ', barGrab: 'Chép địa chỉ',
      secQrKicker: 'QR & REVIEW', secQrTitle: 'Mã QR của tiệm · Đánh giá Google', secQrSub: 'Mã QR riêng của tiệm để dán lên bàn, quầy thu ngân và Instagram, kèm nút đánh giá Google.',
      qrNote: 'Dán QR này lên bàn, quầy thu ngân hoặc bio Instagram. Khách quét là mở ngay trang này.',
      qrDownload: 'Tải ảnh QR (PNG)', qrDemoNote: 'Trong bản demo, QR mở đúng trang demo này.',
      reviewBtn: 'Viết đánh giá Google', reviewNote: 'Trên trang thật, nút này mở link đánh giá Google Business Profile của tiệm.',
      mapArtAria: 'Sơ đồ', lightboxClose: 'Đóng',
      footerMade: 'Trang demo do SaigonPage by DESIGNGAGE làm. Trang thật sẽ mang tên, logo, ảnh và kênh liên hệ của tiệm bạn.',
      footerCta: 'Cần trang như thế này? Đăng ký làm trong 30 giây →', footBack: 'Về trang SaigonPage',
      demoWord: 'SaigonPage Demo'
    },
    en: {
      noticeLabel: 'Announcement', noticeClose: 'Dismiss notice',
      ctaBook: 'Book in 30 sec', ctaDirections: 'Google Maps directions', ctaGrab: 'Copy Grab address',
      reviews: '{n} Google reviews',
      lblTodayHours: 'Today’s hours', lblAddress: 'Address', lblPhone: 'Phone', closedToday: 'Closed today',
      secMenuKicker: 'MENU & PRICES', secMenuTitle: 'Menu · Prices', secMenuSub: 'Tap a category to browse items and prices. Prices are in VND (₫).',
      catAll: 'All', bookThis: 'Book this', minutes: '{n} min',
      secGalleryKicker: 'GALLERY', secGalleryTitle: 'Photo gallery', secGallerySub: 'Tap a photo to view it larger.',
      secBookKicker: 'BOOKING', secBookTitle: 'Book or ask in 30 seconds', secBookSub: 'Pick what you need and tap the button below — your message goes straight to KakaoTalk · Zalo · Gmail.',
      bookStepsBook: '① Service ② Date · time ③ Contact', bookStepsBbq: '① Guests · seat ② Date · time ③ Contact', bookStepsAsk: '① Contact ② Message',
      modeBook: 'Booking', modeAsk: 'Inquiry',
      lblService: 'Choose a service', phService: 'Select a service', lblPeople: 'Guests', lblSeat: 'Seating', lblDate: 'Date', lblTime: 'Time',
      lblName: 'Your name', phName: 'Alex Kim', lblContact: 'Contact', phContact: 'Phone or KakaoTalk / Zalo ID',
      lblNote: 'Requests (optional)', phNoteBloom: 'Design, colour, allergies…', phNoteBbq: 'Birthday, quiet table, high chair…',
      lblMessage: 'Message', phMessage: 'What would you like to know?',
      today: 'Today', tomorrow: 'Tomorrow', days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      slotFull: 'Full', legendAvail: 'Available', legendSelected: 'Selected', legendFull: 'Full',
      slotsNote: 'Past times and already-booked slots are closed automatically. (Optional: calendar time-slot closing)',
      noSlotsToday: 'No time slots left on this date. Please pick another day.',
      lunch: 'Lunch', dinner: 'Dinner', peopleUnit: '{n} guests', seatHint: 'Parties of 6+ are seated in Room B', closedDay: 'Closed',
      btnReview: 'Review booking →', btnReviewAsk: 'Review inquiry →',
      errService: 'Please choose a service.', errSlot: 'Please pick a date and time.', errName: 'Please enter your name.', errContact: 'Please enter your contact.', errMessage: 'Please enter your message.',
      summaryTitle: 'Message to send', summaryHint: 'Tap one channel below — your message is copied and the app opens.',
      sendKakao: 'Send via KakaoTalk', sendZalo: 'Send via Zalo', sendGmail: 'Send via Gmail',
      editBtn: 'Edit', copyBtn: 'Copy message', copiedBtn: 'Copied ✓',
      demoRoute: 'This is a demo, so bookings are sent to SaigonPage (yunitop30 · 090.275.2485 · yunitop@gmail.com). On a real page they go straight to your own KakaoTalk · Zalo · Gmail.',
      toastCopy: 'Copied. Paste it into the window that opened and hit send.', toastGmail: 'Gmail compose opened with your message. Review and send.', toastPopup: 'If no window opened, allow pop-ups for this site.',
      grabToast: 'Grab address copied to clipboard.',
      msgHeadBook: '【SaigonPage demo booking — {shop}】', msgHeadAsk: '【SaigonPage demo inquiry — {shop}】',
      msgService: 'Service', msgWhen: 'When', msgPeople: 'Guests', msgSeat: 'Seat', msgName: 'Name', msgContact: 'Contact', msgNote: 'Requests', msgInquiry: 'Message',
      mailSubjectBook: 'SaigonPage demo booking', mailSubjectAsk: 'SaigonPage demo inquiry',
      methodKakao: 'KakaoTalk', methodZalo: 'Zalo', methodPhone: 'Phone',
      secLocKicker: 'LOCATION & HOURS', secLocTitle: 'Location & hours', secLocSub: 'Google Maps directions, Grab address copy and today’s live status at a glance.',
      lblHours: 'Opening hours', barMap: 'Map', barGrab: 'Copy Grab',
      secQrKicker: 'QR & REVIEW', secQrTitle: 'Storefront QR · Google reviews', secQrSub: 'A shop QR for tables, the counter and Instagram — plus a Google review button.',
      qrNote: 'Put this QR on your tables, at the counter or in your Instagram bio. Guests scan it and this page opens instantly.',
      qrDownload: 'Download QR image (PNG)', qrDemoNote: 'In this demo the QR opens this demo page.',
      reviewBtn: 'Leave a Google review', reviewNote: 'On a real page this button opens the shop’s Google Business Profile review link.',
      mapArtAria: 'Map illustration', lightboxClose: 'Close',
      footerMade: 'Demo page built by SaigonPage by DESIGNGAGE. A real page carries your shop name, logo, photos and channels.',
      footerCta: 'Want a page like this? Apply in 30 seconds →', footBack: 'Back to SaigonPage',
      demoWord: 'SaigonPage Demo'
    }
  };

  var lang = 'ko';
  var state = {
    activeCat: 'all',
    dayKey: null,
    slot: null,
    mode: 'book',
    step: 'form',
    errors: [],
    summary: '',
    bookKey: null,
    bookedSaved: false,
    sent: null,
    lightbox: -1,
    form: { service: '', people: 2, seat: '', name: '', contact: '', method: 'kakao', note: '', message: '' }
  };

  function t(k) { return (T[lang] && T[lang][k]) || T.ko[k] || ''; }
  function tf(k, map) {
    var s = t(k);
    Object.keys(map || {}).forEach(function (key) { s = s.replace('{' + key + '}', map[key]); });
    return s;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtPrice(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + ' ₫';
  }

  /* ───────── date / time (Ho Chi Minh, UTC+7) ───────── */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function toMin(hhmm) { var p = hhmm.split(':'); return Number(p[0]) * 60 + Number(p[1]); }
  function fmtMin(m) { return pad(Math.floor(m / 60)) + ':' + pad(m % 60); }
  function vnNow() { return new Date(Date.now() + 7 * 3600 * 1000); }
  function dayAt(offset) {
    var n = vnNow();
    var base = Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate());
    var d = new Date(base + offset * 86400000);
    return {
      offset: offset,
      key: d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()),
      y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), dow: d.getUTCDay()
    };
  }
  function days7() { var a = []; for (var i = 0; i < 7; i++) a.push(dayAt(i)); return a; }
  function dayFromKey(key) {
    var ds = days7();
    for (var i = 0; i < ds.length; i++) if (ds[i].key === key) return ds[i];
    return null;
  }
  function dowName(dow) { return (T[lang].days || T.ko.days)[dow]; }
  function shortDay(day) { return day.m + '/' + day.d; }

  function hashStr(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function bookedList() {
    try {
      var a = JSON.parse(localStorage.getItem(LS_BOOKED) || '[]');
      return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
  }
  function isBooked(key, time) { return bookedList().indexOf(key + '|' + time) !== -1; }
  function isFull(day, time) { return (hashStr(S.slug + '|' + day.key + '|' + time) % 9) === 0 || isBooked(day.key, time); }
  function saveBooked(key, time) {
    var arr = bookedList();
    var v = key + '|' + time;
    if (arr.indexOf(v) === -1) {
      arr.push(v);
      try { localStorage.setItem(LS_BOOKED, JSON.stringify(arr)); } catch (e) {}
    }
  }
  function windowsFor(dow) { return S.open[dow] || []; }
  function slotsFor(day) {
    var wins = windowsFor(day.dow);
    var now = vnNow();
    var nowMin = now.getUTCHours() * 60 + now.getUTCMinutes();
    var groups = [];
    wins.forEach(function (pair, i) {
      var o = toMin(pair[0]), c = toMin(pair[1]);
      var slots = [];
      for (var m = o; m <= c - S.lastStart; m += 30) {
        if (day.offset === 0 && m <= nowMin + 30) continue;
        var tm = fmtMin(m);
        slots.push({ t: tm, full: isFull(day, tm) });
      }
      if (slots.length) {
        groups.push({ label: wins.length > 1 ? (i === 0 ? 'lunch' : 'dinner') : null, slots: slots });
      }
    });
    return groups;
  }
  function hasOpenSlot(day) {
    var gs = slotsFor(day);
    for (var i = 0; i < gs.length; i++) {
      for (var j = 0; j < gs[i].slots.length; j++) if (!gs[i].slots[j].full) return true;
    }
    return false;
  }
  function ensureDay() {
    var ds = days7();
    var found = null;
    for (var i = 0; i < ds.length; i++) if (hasOpenSlot(ds[i])) { found = ds[i]; break; }
    if (!state.dayKey || !dayFromKey(state.dayKey)) {
      state.dayKey = found ? found.key : ds[0].key;
    }
  }
  function statusOf() {
    var now = vnNow();
    var m = now.getUTCHours() * 60 + now.getUTCMinutes();
    var dow = now.getUTCDay();
    var wins = windowsFor(dow).map(function (p) { return [toMin(p[0]), toMin(p[1])]; });
    for (var i = 0; i < wins.length; i++) {
      if (m >= wins[i][0] && m < wins[i][1]) return { open: true, close: fmtMin(wins[i][1]) };
    }
    for (var j = 0; j < wins.length; j++) {
      if (m < wins[j][0]) {
        return { open: false, next: fmtMin(wins[j][0]), brk: wins.length > 1 && j > 0 && m >= wins[j - 1][1] };
      }
    }
    for (var k = 1; k <= 7; k++) {
      var dw = (dow + k) % 7;
      var w2 = windowsFor(dw);
      if (w2.length) return { open: false, next: fmtMin(toMin(w2[0][0])), brk: false };
    }
    return { open: false, next: '', brk: false };
  }
  function statusText() {
    var st = statusOf();
    if (st.open) return { open: true, text: t('statusOpen') + ' · ' + tf('until', { t: st.close }) };
    if (st.brk) return { open: false, text: t('statusBreak') + ' · ' + tf('opens', { t: st.next }) };
    return { open: false, text: t('statusClosed') + (st.next ? ' · ' + tf('opens', { t: st.next }) : '') };
  }
  function windowsText(dow) {
    var w = windowsFor(dow);
    if (!w.length) return t('closedDay');
    return w.map(function (p) { return p[0] + '–' + p[1]; }).join(' · ');
  }

  /* extend status strings in the dictionary (kept out of the main table for clarity) */
  function ensureStatusKeys() {
    T.ko.statusOpen = '영업 중'; T.ko.statusBreak = '브레이크타임'; T.ko.statusClosed = '영업 종료'; T.ko.until = '{t}까지 영업'; T.ko.opens = '{t} 오픈';
    T.vi.statusOpen = 'Đang mở cửa'; T.vi.statusBreak = 'Nghỉ giữa ca'; T.vi.statusClosed = 'Đã đóng cửa'; T.vi.until = 'mở đến {t}'; T.vi.opens = 'mở lúc {t}';
    T.en.statusOpen = 'Open now'; T.en.statusBreak = 'On break'; T.en.statusClosed = 'Closed'; T.en.until = 'open until {t}'; T.en.opens = 'opens {t}';
  }

  /* ───────── data helpers ───────── */
  function itemById(id) {
    for (var i = 0; i < S.items.length; i++) if (S.items[i].id === id) return S.items[i];
    return null;
  }
  function seatById(id) {
    if (!S.seats) return null;
    for (var i = 0; i < S.seats.length; i++) if (S.seats[i].id === id) return S.seats[i];
    return null;
  }
  function validSeats(people) {
    if (!S.seats) return [];
    return S.seats.filter(function (s) { return people >= s.min && people <= s.max; });
  }
  function normalizeSeat() {
    if (!S.seats) return;
    var vs = validSeats(state.form.people);
    var ok = vs.some(function (s) { return s.id === state.form.seat; });
    if (!ok) state.form.seat = vs.length ? vs[0].id : '';
  }
  function normalizeService() {
    if (S.kind === 'beauty' && state.form.service && !itemById(state.form.service)) state.form.service = '';
  }
  function methodLabel(m) { return m === 'zalo' ? t('methodZalo') : m === 'phone' ? t('methodPhone') : t('methodKakao'); }

  /* ───────── toast / clipboard ───────── */
  var toastTimer;
  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 4200);
  }
  function copyText(text) {
    function legacy() {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        ta.remove();
        return ok;
      } catch (e) { return false; }
    }
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacy(); });
    }
    return Promise.resolve(legacy());
  }

  /* ───────── render: notice & bar ───────── */
  function noticeDismissed() {
    try { return localStorage.getItem(LS_NOTICE) === '1'; } catch (e) { return false; }
  }
  function renderNotice() {
    var el = document.getElementById('notice');
    if (!el) return;
    if (noticeDismissed()) { el.innerHTML = ''; return; }
    el.innerHTML =
      '<div class="notice" role="region" aria-label="' + esc(t('noticeLabel')) + '">' +
        '<span>' + esc(S.notice[lang]) + '</span>' +
        '<button class="notice-close" type="button" data-act="notice-close" aria-label="' + esc(t('noticeClose')) + '">×</button>' +
      '</div>';
  }
  function renderShopbar() {
    var el = document.getElementById('shopbar');
    if (!el) return;
    el.innerHTML =
      '<div class="bar-inner">' +
        '<a class="shop-brand" href="#top">' +
          '<span class="shop-mark" aria-hidden="true">' + esc(S.initial) + '</span>' +
          '<span class="shop-brand-text"><b>' + esc(S.name[lang]) + '</b><small>' + esc(S.tagline[lang]) + '</small></span>' +
          '<span class="demo-chip">DEMO</span>' +
        '</a>' +
        '<div class="lang" role="group" aria-label="Language">' +
          ['ko', 'vi', 'en'].map(function (l) {
            return '<button type="button" data-act="lang" data-lang="' + l + '" aria-pressed="' + (l === lang ? 'true' : 'false') + '">' + l.toUpperCase() + '</button>';
          }).join('') +
        '</div>' +
        '<a class="btn btn-accent bar-cta" href="#book" data-act="go-book">' + esc(t('ctaBook')) + '</a>' +
      '</div>';
  }

  /* ───────── render: sections ───────── */
  function renderHero() {
    var st = statusText();
    return '' +
      '<section class="hero" id="top">' +
        '<div class="hero-bg"><img src="' + S.hero + '" alt="' + esc(S.name[lang]) + '"></div>' +
        '<div class="hero-shade"></div>' +
        '<div class="hero-inner">' +
          '<div class="hero-pills">' +
            '<span class="pill' + (st.open ? '' : ' is-closed') + '"><span class="st-dot"></span>' + esc(st.text) + '</span>' +
            '<span class="pill"><span class="star" aria-hidden="true">★</span>' + esc(S.rating.toFixed(1)) + ' · ' + esc(tf('reviews', { n: S.reviews })) + '</span>' +
          '</div>' +
          '<h1>' + esc(S.name[lang]) + '</h1>' +
          '<p class="hero-tag">' + esc(S.tagline[lang]) + '</p>' +
          '<p class="hero-desc">' + esc(S.desc[lang]) + '</p>' +
          '<div class="hero-actions">' +
            '<button class="btn btn-accent" type="button" data-act="go-book">' + esc(t('ctaBook')) + '</button>' +
            '<a class="btn btn-glass" href="' + S.mapsUrl + '" target="_blank" rel="noopener">' + ICON.pin + esc(t('ctaDirections')) + '</a>' +
            '<button class="btn btn-glass" type="button" data-act="grab">' + ICON.copy + esc(t('ctaGrab')) + '</button>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function renderFacts() {
    var now = vnNow();
    var st = statusText();
    return '' +
      '<section class="facts" aria-label="Info"><div class="facts-grid">' +
        '<div class="fact"><span class="fact-ico">' + ICON.clock + '</span><div><small>' + esc(t('lblTodayHours')) + '</small><strong class="' + (st.open ? 'live-open' : 'live-closed') + '">' + esc(windowsText(now.getUTCDay())) + ' · ' + esc(st.text) + '</strong></div></div>' +
        '<div class="fact"><span class="fact-ico">' + ICON.pin + '</span><div><small>' + esc(t('lblAddress')) + '</small><strong>' + esc(S.address[lang]) + '</strong></div></div>' +
        '<div class="fact"><span class="fact-ico">' + ICON.phone + '</span><div><small>' + esc(t('lblPhone')) + '</small><strong><a href="tel:' + esc(S.phone.replace(/\s+/g, '')) + '">' + esc(S.phone) + '</a></strong></div></div>' +
      '</div></section>';
  }

  function renderMenu() {
    var cats = '<button type="button" class="cat' + (state.activeCat === 'all' ? ' on' : '') + '" data-act="cat" data-cat="all">' + esc(t('catAll')) + '</button>' +
      S.categories.map(function (c) {
        return '<button type="button" class="cat' + (state.activeCat === c.id ? ' on' : '') + '" data-act="cat" data-cat="' + c.id + '">' + esc(c.name[lang]) + '</button>';
      }).join('');
    var items = S.items.filter(function (it) { return state.activeCat === 'all' || it.cat === state.activeCat; });
    var list = items.map(function (it) {
      var bookBtn = S.kind === 'beauty' ? '<button type="button" class="mi-book" data-act="book-item" data-id="' + it.id + '">' + esc(t('bookThis')) + '</button>' : '';
      var min = it.min ? '<span class="mi-min">' + esc(tf('minutes', { n: it.min })) + '</span>' : '<span></span>';
      return '<article class="menu-item">' +
        '<div class="mi-top"><h3 class="mi-name">' + esc(it.name[lang]) + '</h3><span class="mi-price">' + fmtPrice(it.price) + '</span></div>' +
        '<p class="mi-desc">' + esc(it.desc[lang]) + '</p>' +
        '<div class="mi-foot">' + min + bookBtn + '</div>' +
      '</article>';
    }).join('');
    return '' +
      '<section class="sec" id="menu"><div class="wrap">' +
        '<div class="sec-head"><p class="kicker">' + esc(t('secMenuKicker')) + '</p><h2>' + esc(t('secMenuTitle')) + '</h2><p class="sec-sub">' + esc(t('secMenuSub')) + '</p></div>' +
        '<div class="cats" role="tablist" aria-label="Categories">' + cats + '</div>' +
        '<div class="menu-list" id="menuList">' + list + '</div>' +
      '</div></section>';
  }

  function renderGallery() {
    var cells = S.gallery.map(function (g, i) {
      return '<button type="button" class="g-item" data-act="gallery" data-i="' + i + '" aria-label="' + esc(g.cap[lang]) + '">' +
        '<img src="' + g.img + '" alt="' + esc(g.cap[lang]) + '" loading="lazy">' +
        '<span class="g-cap">' + esc(g.cap[lang]) + '</span>' +
      '</button>';
    }).join('');
    return '' +
      '<section class="sec sec-alt" id="gallery"><div class="wrap">' +
        '<div class="sec-head"><p class="kicker">' + esc(t('secGalleryKicker')) + '</p><h2>' + esc(t('secGalleryTitle')) + '</h2><p class="sec-sub">' + esc(t('secGallerySub')) + '</p></div>' +
        '<div class="gallery">' + cells + '</div>' +
      '</div></section>';
  }

  function hasErr(field) {
    return state.errors.some(function (e) { return e.field === field; });
  }

  function renderForm() {
    var f = state.form;
    var isBook = state.mode === 'book';
    var top = '' +
      '<div class="book-top">' +
        '<div class="mode-tabs" role="tablist">' +
          '<button type="button" role="tab" aria-selected="' + (isBook ? 'true' : 'false') + '" class="' + (isBook ? 'on' : '') + '" data-act="mode" data-mode="book">' + esc(t('modeBook')) + '</button>' +
          '<button type="button" role="tab" aria-selected="' + (!isBook ? 'true' : 'false') + '" class="' + (!isBook ? 'on' : '') + '" data-act="mode" data-mode="ask">' + esc(t('modeAsk')) + '</button>' +
        '</div>' +
        '<span class="book-steps">' + esc(isBook ? (S.kind === 'beauty' ? t('bookStepsBook') : t('bookStepsBbq')) : t('bookStepsAsk')) + '</span>' +
      '</div>';

    var body = '';
    if (isBook) {
      if (S.kind === 'beauty') {
        var opts = '<option value="">' + esc(t('phService')) + '</option>' + S.items.map(function (it) {
          return '<option value="' + it.id + '"' + (f.service === it.id ? ' selected' : '') + '>' + esc(it.name[lang]) + ' — ' + fmtPrice(it.price) + ' · ' + tf('minutes', { n: it.min }) + '</option>';
        }).join('');
        body += '<div class="field"><label for="f-service">' + esc(t('lblService')) + '</label>' +
          '<select id="f-service" data-field="service" aria-invalid="' + (hasErr('service') ? 'true' : 'false') + '">' + opts + '</select></div>';
      }

      if (S.kind === 'bbq') {
        var pplOpts = '';
        for (var p = 1; p <= 12; p++) pplOpts += '<option value="' + p + '"' + (f.people === p ? ' selected' : '') + '>' + esc(tf('peopleUnit', { n: p })) + '</option>';
        var vs = validSeats(f.people);
        var seatChips = (S.seats || []).map(function (s) {
          var ok = vs.some(function (v) { return v.id === s.id; });
          return '<button type="button" class="chip' + (f.seat === s.id ? ' on' : '') + '" data-act="seat" data-seat="' + s.id + '"' + (ok ? '' : ' disabled') + ' aria-pressed="' + (f.seat === s.id ? 'true' : 'false') + '">' + esc(s.name[lang]) + '<small>' + s.min + '–' + s.max + '</small></button>';
        }).join('');
        body += '<div class="f-row">' +
          '<div class="field"><label for="f-people">' + esc(t('lblPeople')) + '</label><select id="f-people" data-field="people">' + pplOpts + '</select></div>' +
          '<div class="field"><span class="f-label">' + esc(t('lblSeat')) + '</span><div class="chips-wrap" role="group" aria-label="' + esc(t('lblSeat')) + '">' + seatChips + '</div>' +
            (f.people >= 6 ? '<p class="hint">' + esc(t('seatHint')) + '</p>' : '') +
          '</div>' +
        '</div>';
      }

      /* date */
      var ds = days7();
      var chips = ds.map(function (day) {
        var open = hasOpenSlot(day);
        var on = state.dayKey === day.key;
        var topLabel = day.offset === 0 ? t('today') : day.offset === 1 ? t('tomorrow') : dowName(day.dow);
        var sub = !open ? t('slotFull') : (day.offset <= 1 ? dowName(day.dow) : '');
        return '<button type="button" class="date-chip' + (on ? ' on' : '') + '" data-act="day" data-key="' + day.key + '" aria-pressed="' + (on ? 'true' : 'false') + '"' + (open ? '' : ' disabled') + '>' +
          '<span class="dc-dow">' + esc(topLabel) + '</span>' +
          '<span class="dc-date">' + esc(shortDay(day)) + '</span>' +
          '<span class="dc-sub">' + esc(sub) + '</span>' +
        '</button>';
      }).join('');
      body += '<div class="field"><span class="f-label">' + esc(t('lblDate')) + '</span><div class="date-chips" role="group" aria-label="' + esc(t('lblDate')) + '">' + chips + '</div></div>';

      /* time slots */
      var day = dayFromKey(state.dayKey);
      var groups = day ? slotsFor(day) : [];
      var anyAvailable = false;
      var slotHtml = groups.map(function (g) {
        var btns = g.slots.map(function (s) {
          if (!s.full) anyAvailable = true;
          var on = state.slot === s.t && !s.full;
          return '<button type="button" class="slot' + (on ? ' on' : '') + '" data-act="slot" data-time="' + s.t + '" aria-pressed="' + (on ? 'true' : 'false') + '"' + (s.full ? ' disabled' : '') + '>' +
            '<span class="st">' + s.t + '</span>' +
            (s.full ? '<span class="sf">' + esc(t('slotFull')) + '</span>' : '') +
          '</button>';
        }).join('');
        return '<div class="slot-group"><p class="slot-group-label">' + (g.label ? esc(t(g.label)) : '&nbsp;') + '</p><div class="slots">' + btns + '</div></div>';
      }).join('');
      if (!groups.length || !anyAvailable) {
        slotHtml = '<p class="slot-empty">' + esc(t('noSlotsToday')) + '</p>' + slotHtml;
      }
      body += '<div class="field"><span class="f-label">' + esc(t('lblTime')) + '</span>' +
        '<div class="slot-wrap">' + slotHtml + '</div>' +
        '<div class="legend"><span><i class="lg-dot"></i>' + esc(t('legendAvail')) + '</span><span><i class="lg-dot on"></i>' + esc(t('legendSelected')) + '</span><span><i class="lg-dot off"></i>' + esc(t('legendFull')) + '</span></div>' +
        '<p class="hint">' + esc(t('slotsNote')) + '</p></div>';

      body += '<div class="f-row">' +
        '<div class="field"><label for="f-name">' + esc(t('lblName')) + '</label><input id="f-name" type="text" data-field="name" autocomplete="name" maxlength="40" placeholder="' + esc(t('phName')) + '" value="' + esc(f.name) + '" aria-invalid="' + (hasErr('name') ? 'true' : 'false') + '"></div>' +
        '<div class="field"><label for="f-contact">' + esc(t('lblContact')) + '</label>' +
          '<div class="chips-wrap" role="group" aria-label="' + esc(t('lblContact')) + '">' +
            ['kakao', 'zalo', 'phone'].map(function (m) {
              return '<button type="button" class="chip' + (f.method === m ? ' on' : '') + '" data-act="method" data-method="' + m + '" aria-pressed="' + (f.method === m ? 'true' : 'false') + '">' + esc(t('method' + m.charAt(0).toUpperCase() + m.slice(1))) + '</button>';
            }).join('') +
          '</div>' +
          '<input id="f-contact" type="text" data-field="contact" autocomplete="tel" maxlength="60" placeholder="' + esc(t('phContact')) + '" value="' + esc(f.contact) + '" aria-invalid="' + (hasErr('contact') ? 'true' : 'false') + '">' +
        '</div>' +
      '</div>';
      body += '<div class="field"><label for="f-note">' + esc(t('lblNote')) + '</label><textarea id="f-note" data-field="note" maxlength="200" placeholder="' + esc(t(S.kind === 'beauty' ? 'phNoteBloom' : 'phNoteBbq')) + '">' + esc(f.note) + '</textarea></div>';
    } else {
      body += '<div class="f-row">' +
        '<div class="field"><label for="f-name">' + esc(t('lblName')) + '</label><input id="f-name" type="text" data-field="name" autocomplete="name" maxlength="40" placeholder="' + esc(t('phName')) + '" value="' + esc(f.name) + '" aria-invalid="' + (hasErr('name') ? 'true' : 'false') + '"></div>' +
        '<div class="field"><label for="f-contact">' + esc(t('lblContact')) + '</label>' +
          '<div class="chips-wrap" role="group" aria-label="' + esc(t('lblContact')) + '">' +
            ['kakao', 'zalo', 'phone'].map(function (m) {
              return '<button type="button" class="chip' + (f.method === m ? ' on' : '') + '" data-act="method" data-method="' + m + '" aria-pressed="' + (f.method === m ? 'true' : 'false') + '">' + esc(t('method' + m.charAt(0).toUpperCase() + m.slice(1))) + '</button>';
            }).join('') +
          '</div>' +
          '<input id="f-contact" type="text" data-field="contact" autocomplete="tel" maxlength="60" placeholder="' + esc(t('phContact')) + '" value="' + esc(f.contact) + '" aria-invalid="' + (hasErr('contact') ? 'true' : 'false') + '">' +
        '</div>' +
      '</div>';
      body += '<div class="field"><label for="f-message">' + esc(t('lblMessage')) + '</label><textarea id="f-message" data-field="message" maxlength="400" placeholder="' + esc(t('phMessage')) + '" aria-invalid="' + (hasErr('message') ? 'true' : 'false') + '">' + esc(f.message) + '</textarea></div>';
    }

    var err = state.errors.length
      ? '<p class="form-err" id="bookErr" role="alert">' + esc(state.errors.map(function (e) { return e.msg; }).join(' ')) + '</p>'
      : '';

    return top + '<form class="f-grid" id="bookForm" novalidate>' + body + err +
      '<button class="btn btn-accent submit-btn" type="button" data-act="review">' + esc(isBook ? t('btnReview') : t('btnReviewAsk')) + '</button>' +
      '</form>';
  }

  function renderSummary() {
    var isBook = state.mode === 'book';
    return '' +
      '<div class="book-top"><div class="mode-tabs" aria-hidden="true">' +
        '<button type="button" class="on" tabindex="-1">' + esc(isBook ? t('modeBook') : t('modeAsk')) + '</button>' +
      '</div></div>' +
      '<h3 class="summary-title">' + esc(t('summaryTitle')) + '</h3>' +
      '<p class="summary-sub">' + esc(t('summaryHint')) + '</p>' +
      '<pre class="msg-box" id="summaryMsg">' + esc(state.summary) + '</pre>' +
      '<div class="send-row">' +
        '<button class="btn btn-kakao" type="button" data-act="send" data-ch="kakao">' + esc(t('sendKakao')) + '</button>' +
        '<button class="btn btn-zalo" type="button" data-act="send" data-ch="zalo">' + esc(t('sendZalo')) + '</button>' +
        '<button class="btn btn-gmail" type="button" data-act="send" data-ch="gmail">' + esc(t('sendGmail')) + '</button>' +
      '</div>' +
      '<div class="summary-foot">' +
        '<button class="link-btn" type="button" data-act="edit">← ' + esc(t('editBtn')) + '</button>' +
        '<button class="link-btn" type="button" data-act="copy-msg">' + esc(t('copyBtn')) + '</button>' +
      '</div>' +
      '<p class="demo-route">' + esc(t('demoRoute')) + '</p>';
  }

  function renderBook() {
    return '' +
      '<section class="sec" id="book"><div class="wrap">' +
        '<div class="sec-head"><p class="kicker">' + esc(t('secBookKicker')) + '</p><h2>' + esc(t('secBookTitle')) + '</h2><p class="sec-sub">' + esc(t('secBookSub')) + '</p></div>' +
        '<div class="book-card" id="bookCard">' + (state.step === 'summary' ? renderSummary() : renderForm()) + '</div>' +
      '</div></section>';
  }

  function renderLocation() {
    var now = vnNow();
    var todayDow = now.getUTCDay();
    var st = statusText();
    var order = [1, 2, 3, 4, 5, 6, 0];
    var rows = order.map(function (dow) {
      var w = windowsFor(dow);
      return '<tr' + (dow === todayDow ? ' class="today"' : '') + '>' +
        '<td class="dow">' + esc(dowName(dow)) + '</td>' +
        '<td class="hr-time' + (w.length ? '' : ' day-off') + '">' + esc(windowsText(dow)) + '</td>' +
      '</tr>';
    }).join('');
    return '' +
      '<section class="sec sec-alt" id="location"><div class="wrap">' +
        '<div class="sec-head"><p class="kicker">' + esc(t('secLocKicker')) + '</p><h2>' + esc(t('secLocTitle')) + '</h2><p class="sec-sub">' + esc(t('secLocSub')) + '</p></div>' +
        '<div class="loc-grid">' +
          '<div class="loc-card">' +
            '<div class="map-art" role="img" aria-label="' + esc(t('mapArtAria')) + '">' +
              '<svg class="map-pin" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 22s7.5-6.5 7.5-12A7.5 7.5 0 0 0 4.5 10c0 5.5 7.5 12 7.5 12z"/><circle cx="12" cy="10" r="2.7" fill="#fff"/></svg>' +
            '</div>' +
            '<div class="loc-row"><span class="loc-ico">' + ICON.pin + '</span><div><small>' + esc(t('lblAddress')) + '</small><strong>' + esc(S.address[lang]) + '</strong></div></div>' +
            '<div class="loc-row"><span class="loc-ico">' + ICON.phone + '</span><div><small>' + esc(t('lblPhone')) + '</small><strong><a href="tel:' + esc(S.phone.replace(/\s+/g, '')) + '">' + esc(S.phone) + '</a></strong></div></div>' +
            '<div class="loc-actions">' +
              '<a class="btn btn-accent btn-sm" href="' + S.mapsUrl + '" target="_blank" rel="noopener">' + ICON.pin + esc(t('ctaDirections')) + '</a>' +
              '<button class="btn btn-line btn-sm" type="button" data-act="grab">' + ICON.copy + esc(t('ctaGrab')) + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="loc-card">' +
            '<div class="hours-title">' + ICON.clock + esc(t('lblHours')) + '</div>' +
            '<table class="hours-table"><tbody>' + rows + '</tbody></table>' +
            '<div class="hours-status' + (st.open ? '' : ' is-closed') + '"><span class="st-dot"></span>' + esc(st.text) + '</div>' +
          '</div>' +
        '</div>' +
      '</div></section>';
  }

  function renderQr() {
    return '' +
      '<section class="sec" id="qr"><div class="wrap">' +
        '<div class="sec-head"><p class="kicker">' + esc(t('secQrKicker')) + '</p><h2>' + esc(t('secQrTitle')) + '</h2><p class="sec-sub">' + esc(t('secQrSub')) + '</p></div>' +
        '<div class="qr-card">' +
          '<img class="qr-img" src="' + S.qr + '" alt="' + esc(S.name[lang]) + ' QR" width="172" height="172">' +
          '<div class="qr-body">' +
            '<h3>' + esc(t('secQrTitle')) + '</h3>' +
            '<p>' + esc(t('qrNote')) + '</p>' +
            '<div class="qr-actions">' +
              '<a class="btn btn-line btn-sm" href="' + S.qr + '" download="saigonpage-qr-' + S.slug + '.png">⬇ ' + esc(t('qrDownload')) + '</a>' +
              '<a class="btn btn-accent btn-sm" href="' + S.reviewUrl + '" target="_blank" rel="noopener">★ ' + esc(t('reviewBtn')) + '</a>' +
            '</div>' +
            '<p class="qr-fine">' + esc(t('qrDemoNote') + ' ' + t('reviewNote')) + '</p>' +
          '</div>' +
        '</div>' +
      '</div></section>';
  }

  function renderApp() {
    var el = document.getElementById('app');
    if (!el) return;
    el.innerHTML = renderHero() + renderFacts() + renderMenu() + renderGallery() + renderBook() + renderLocation() + renderQr();
  }

  function renderFooter() {
    var el = document.getElementById('shopfoot');
    if (!el) return;
    el.innerHTML =
      '<div class="foot-inner">' +
        '<div class="foot-brand"><span class="shop-mark" aria-hidden="true">' + esc(S.initial) + '</span><span>' + esc(S.name[lang]) + ' · ' + esc(S.tagline[lang]) + '</span></div>' +
        '<p class="foot-line">' + esc(S.address[lang]) + ' · ' + esc(S.phone) + '</p>' +
        '<p class="foot-line">' + esc(t('footerMade')) + '</p>' +
        '<a class="btn btn-accent foot-cta" href="/#apply">' + esc(t('footerCta')) + '</a>' +
        '<p class="foot-back"><a href="/">← ' + esc(t('footBack')) + '</a> · DEMO</p>' +
      '</div>';
  }

  function renderBottombar() {
    var el = document.getElementById('bottombar');
    if (!el) return;
    el.innerHTML =
      '<button type="button" data-act="go-book">' + ICON.calendar + '<span>' + esc(t('ctaBook')) + '</span></button>' +
      '<a href="' + S.mapsUrl + '" target="_blank" rel="noopener">' + ICON.pin + '<span>' + esc(t('barMap')) + '</span></a>' +
      '<button type="button" data-act="grab">' + ICON.copy + '<span>' + esc(t('barGrab')) + '</span></button>';
  }

  /* ───────── language / meta ───────── */
  function readLang() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q && T[q]) return q;
      var saved = localStorage.getItem(LS_LANG);
      if (saved && T[saved]) return saved;
    } catch (e) {}
    return 'ko';
  }
  function applyMeta() {
    document.documentElement.lang = lang;
    document.title = S.name[lang] + ' — ' + S.tagline[lang] + ' | ' + t('demoWord');
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', S.name[lang] + ' — ' + S.desc[lang]);
  }
  function setLang(next) {
    if (!T[next] || next === lang) return;
    lang = next;
    try { localStorage.setItem(LS_LANG, lang); } catch (e) {}
    render();
    if (state.lightbox >= 0) openLightbox(state.lightbox);
  }

  /* ───────── render with scroll preservation ───────── */
  function render() {
    var y = window.scrollY;
    var root = document.documentElement;
    var prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    applyMeta();
    renderNotice();
    renderShopbar();
    renderApp();
    renderFooter();
    renderBottombar();
    window.scrollTo(0, y);
    root.style.scrollBehavior = prev;
  }

  function scrollToBook() {
    var el = document.getElementById('book');
    if (el) el.scrollIntoView({ block: 'start' });
  }
  function focusFirstError() {
    var el = document.querySelector('#book [aria-invalid="true"]');
    if (el && el.focus) el.focus({ preventScroll: true });
  }

  /* ───────── messages ───────── */
  function buildBookMessage() {
    var f = state.form;
    var lines = [tf('msgHeadBook', { shop: S.name[lang] })];
    if (S.kind === 'beauty') {
      var it = itemById(f.service);
      if (it) lines.push(t('msgService') + ': ' + it.name[lang] + ' (' + fmtPrice(it.price) + ' · ' + tf('minutes', { n: it.min }) + ')');
    }
    var day = dayFromKey(state.bookKey || state.dayKey);
    if (day) lines.push(t('msgWhen') + ': ' + shortDay(day) + ' (' + dowName(day.dow) + ') ' + state.slot);
    if (S.kind === 'bbq') {
      lines.push(t('msgPeople') + ': ' + tf('peopleUnit', { n: f.people }));
      var st = seatById(f.seat);
      if (st) lines.push(t('msgSeat') + ': ' + st.name[lang]);
    }
    if (f.name.trim()) lines.push(t('msgName') + ': ' + f.name.trim());
    if (f.contact.trim()) lines.push(t('msgContact') + ': ' + methodLabel(f.method) + ' ' + f.contact.trim());
    if (f.note.trim()) lines.push(t('msgNote') + ': ' + f.note.trim());
    return lines.join('\n');
  }
  function buildAskMessage() {
    var f = state.form;
    var lines = [tf('msgHeadAsk', { shop: S.name[lang] })];
    if (f.name.trim()) lines.push(t('msgName') + ': ' + f.name.trim());
    if (f.contact.trim()) lines.push(t('msgContact') + ': ' + methodLabel(f.method) + ' ' + f.contact.trim());
    lines.push(t('msgInquiry') + ': ' + f.message.trim());
    return lines.join('\n');
  }
  function mailUrl(msg) {
    var subject = state.mode === 'book' ? tf('mailSubjectBook', { shop: S.name[lang] }) : tf('mailSubjectAsk', { shop: S.name[lang] });
    return 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(CONTACT.gmail) +
      '&su=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(msg);
  }

  /* ───────── actions ───────── */
  function onReview() {
    var f = state.form;
    var errs = [];
    if (state.mode === 'book') {
      if (S.kind === 'beauty' && !itemById(f.service)) errs.push({ field: 'service', msg: t('errService') });
      var day = dayFromKey(state.dayKey);
      var validSlot = false;
      if (day && state.slot) {
        var gs = slotsFor(day);
        for (var i = 0; i < gs.length; i++) {
          for (var j = 0; j < gs[i].slots.length; j++) {
            if (gs[i].slots[j].t === state.slot && !gs[i].slots[j].full) validSlot = true;
          }
        }
      }
      if (!validSlot) errs.push({ field: 'slot', msg: t('errSlot') });
      if (!f.name.trim()) errs.push({ field: 'name', msg: t('errName') });
      if (!f.contact.trim()) errs.push({ field: 'contact', msg: t('errContact') });
      if (errs.length) {
        state.errors = errs;
        render();
        focusFirstError();
        return;
      }
      state.errors = [];
      state.bookKey = state.dayKey;
      state.bookedSaved = false;
      state.summary = buildBookMessage();
    } else {
      if (!f.name.trim()) errs.push({ field: 'name', msg: t('errName') });
      if (!f.contact.trim()) errs.push({ field: 'contact', msg: t('errContact') });
      if (!f.message.trim()) errs.push({ field: 'message', msg: t('errMessage') });
      if (errs.length) {
        state.errors = errs;
        render();
        focusFirstError();
        return;
      }
      state.errors = [];
      state.summary = buildAskMessage();
    }
    state.step = 'summary';
    render();
    scrollToBook();
  }

  function onSend(ch) {
    var msg = state.summary;
    if (!msg) return;
    var url = ch === 'gmail' ? mailUrl(msg) : ch === 'zalo' ? CONTACT.zaloUrl : CONTACT.kakaoUrl;
    window.open(url, '_blank', 'noopener');
    if (ch === 'gmail') toast(t('toastGmail'));
    else copyText(msg).then(function (ok) { toast(ok ? t('toastCopy') : t('toastPopup')); });
    if (state.mode === 'book' && !state.bookedSaved && state.bookKey && state.slot) {
      saveBooked(state.bookKey, state.slot);
      state.bookedSaved = true;
      state.slot = null;
      render();
    }
  }

  function onGrab() {
    copyText(S.grab).then(function (ok) { toast(ok ? t('grabToast') : t('toastPopup')); });
  }

  function openLightbox(i) {
    var g = S.gallery[i];
    if (!g) return;
    state.lightbox = i;
    var lb = document.getElementById('lightbox');
    lb.innerHTML = '<div class="lb-inner"><img src="' + g.img + '" alt="' + esc(g.cap[lang]) + '"><p class="lb-cap">' + esc(g.cap[lang]) + '</p></div>' +
      '<button class="lb-close" type="button" data-act="close-lightbox" aria-label="' + esc(t('lightboxClose')) + '">×</button>';
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    state.lightbox = -1;
    var lb = document.getElementById('lightbox');
    if (lb) { lb.hidden = true; lb.innerHTML = ''; }
    document.body.style.overflow = '';
  }

  /* ───────── events ───────── */
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) {
      var lb = document.getElementById('lightbox');
      if (lb && !lb.hidden && e.target === lb) closeLightbox();
      return;
    }
    var act = el.getAttribute('data-act');
    if (act === 'lang') { setLang(el.getAttribute('data-lang')); return; }
    if (act === 'notice-close') {
      try { localStorage.setItem(LS_NOTICE, '1'); } catch (err) {}
      renderNotice();
      return;
    }
    if (act === 'cat') { state.activeCat = el.getAttribute('data-cat'); render(); return; }
    if (act === 'day') {
      if (el.disabled) return;
      var k = el.getAttribute('data-key');
      if (k && k !== state.dayKey) {
        state.dayKey = k;
        state.slot = null;
        state.errors = state.errors.filter(function (x) { return x.field !== 'slot'; });
        render();
      }
      return;
    }
    if (act === 'slot') {
      if (el.disabled) return;
      state.slot = el.getAttribute('data-time');
      state.errors = state.errors.filter(function (x) { return x.field !== 'slot'; });
      render();
      return;
    }
    if (act === 'mode') {
      var m = el.getAttribute('data-mode');
      if (m !== state.mode) {
        state.mode = m;
        state.step = 'form';
        state.errors = [];
        render();
      }
      return;
    }
    if (act === 'method') { state.form.method = el.getAttribute('data-method'); render(); return; }
    if (act === 'seat') {
      if (el.disabled) return;
      state.form.seat = el.getAttribute('data-seat');
      render();
      return;
    }
    if (act === 'book-item') {
      state.form.service = el.getAttribute('data-id');
      state.mode = 'book';
      state.step = 'form';
      state.errors = state.errors.filter(function (x) { return x.field !== 'service'; });
      render();
      scrollToBook();
      return;
    }
    if (act === 'go-book') {
      state.mode = 'book';
      state.step = 'form';
      render();
      scrollToBook();
      return;
    }
    if (act === 'review') { onReview(); return; }
    if (act === 'edit') { state.step = 'form'; render(); scrollToBook(); return; }
    if (act === 'send') { onSend(el.getAttribute('data-ch')); return; }
    if (act === 'copy-msg') {
      copyText(state.summary).then(function (ok) { toast(ok ? t('toastCopy') : t('toastPopup')); });
      return;
    }
    if (act === 'grab') { onGrab(); return; }
    if (act === 'gallery') { openLightbox(Number(el.getAttribute('data-i'))); return; }
    if (act === 'close-lightbox') { closeLightbox(); return; }
  });

  document.addEventListener('input', function (e) {
    var el = e.target;
    var f = el.getAttribute && el.getAttribute('data-field');
    if (!f) return;
    if (f === 'name' || f === 'contact' || f === 'note' || f === 'message') {
      state.form[f] = el.value;
      if (el.getAttribute('aria-invalid') === 'true') el.setAttribute('aria-invalid', 'false');
      var fieldKey = f === 'message' ? 'message' : f;
      state.errors = state.errors.filter(function (x) { return x.field !== fieldKey; });
      var eb = document.getElementById('bookErr');
      if (eb && !state.errors.length) eb.hidden = true;
    }
  });

  document.addEventListener('change', function (e) {
    var el = e.target;
    var f = el.getAttribute && el.getAttribute('data-field');
    if (f === 'service') {
      state.form.service = el.value;
      state.errors = state.errors.filter(function (x) { return x.field !== 'service'; });
      render();
    }
    if (f === 'people') {
      state.form.people = Number(el.value) || 1;
      normalizeSeat();
      render();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state.lightbox >= 0) closeLightbox();
  });

  /* ───────── init ───────── */
  function init() {
    ensureStatusKeys();
    lang = readLang();
    ensureDay();
    normalizeService();
    normalizeSeat();
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
