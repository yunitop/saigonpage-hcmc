/* SaigonPage — landing page i18n + application form */
(function () {
  'use strict';

  var CONTACT = {
    gmail: 'yunitop@gmail.com',
    kakaoId: 'yunitop30',
    kakaoUrl: 'https://pf.kakao.com/_cxlxibX/chat'
  };
  var LS_LANG = 'sp_lang';

  var T = {
    ko: {
      title: 'SaigonPage — 베트남 전역 소상공인 3개국어 미니 홈페이지',
      desc: '인스타·구글맵·매장 QR에 걸어두는 한·베·영 3개국어 미니 홈페이지 풀세트. 호치민·하노이·다낭·나트랑·푸꾸옥 등 베트남 전역. 사장님 자료만 보내면 24시간 안에 납품합니다. 1회 2,500,000 ₫.',
      skip: '본문 바로가기',
      navFeatures: '기능', navDemo: '라이브 데모', navHow: '진행 순서', navPricing: '가격', navCta: '30초 신청',
      heroEyebrow: 'SAIGONPAGE · 베트남 전역',
      heroTitle: '인스타 · 구글맵 · 매장 QR에 걸어두는<br><em>3개국어 미니 홈페이지</em> 풀세트',
      heroLead: '사장님 자료만 보내주시면 <strong>24시간 안에 납품</strong>합니다. 호치민 · 하노이 · 다낭 · 나트랑 · 푸꾸옥 등 <strong>베트남 전역</strong> 어디서든 신청하세요. 한·베·영 전환, 가격표, 30초 예약폼, 매장 QR까지 — 링크 하나로 끝냅니다.',
      heroCta1: '라이브 데모 열어보기', heroCta2: '30초 제작 신청',
      heroProof: '1회 제작 2,500,000 ₫ · 추가 비용 없음 · 24시간 납품',
      chip1: '3개국어 KO·VI·EN', chip2: '24시간 내 납품', chip3: '예약폼 · QR 포함', chip4: '베트남 전역 · 호치민 · 하노이 · 다낭 · 나트랑 · 푸꾸옥',
      pmTag: '호치민 7군 · 네일 · 속눈썹', pmNotice: '🎄 크리스마스 주간 젤+속눈썹 10% 할인', pmOpen: '● 영업 중',
      pm1: '젤 네일', pm2: '젤 네일 아트', pm3: '속눈썹 연장', pmCta: '30초 예약하기',
      fb1: 'KO · VI · EN 전환', fb2: '자료 전달 → 납품', fb3: '매장 QR PNG',
      audience: '한국인 손님은 카톡으로, 베트남 손님은 Zalo로, 외국인 손님은 영어로. 같은 링크 하나로 모두 응대합니다.',
      featuresKicker: '01 — 입점 샵 핵심 기능', featuresTitle: '입점 샵에 들어가는 6가지 핵심 기능', featuresSub: '데모 페이지에서 6가지 모두 실제로 눌러볼 수 있습니다.',
      f1t: '한·베·영 3개국어 전환', f1d: '상단 버튼 한 번으로 한국어 · Tiếng Việt · English가 바뀝니다. 손님이 고른 언어로 가격과 예약폼까지 그대로.',
      f2t: '메뉴·시술 가격표 & 사진 갤러리', f2d: '업종에 맞는 카테고리별 가격표와 고해상도 사진 갤러리. 사진을 누르면 크게 보입니다.',
      f3t: '30초 예약·문의 폼', f3d: '손님이 30초 만에 예약 내용을 보내면 카톡 · Zalo · Gmail로 바로 전달. 옵션으로 캘린더 시간대 마감까지 연동합니다.',
      f4t: '구글맵 길찾기 · 그랩 주소 · 영업시간', f4d: '구글맵 길찾기 버튼, 그랩(Grab) 목적지에 붙여넣을 주소 복사, 호치민 시간 기준 실시간 영업 상태까지.',
      f5t: '매장 전용 QR PNG · 구글 리뷰 버튼', f5d: '가게 링크가 담긴 QR 이미지를 PNG로 드립니다. 테이블·계산대·인스타에 걸고, 구글 리뷰 버튼으로 리뷰를 모으세요.',
      f6t: '상단 이벤트 · 휴무 공지 배너', f6d: '프로모션·임시 휴무·연휴 영업시간을 페이지 맨 위 띠 배너로 바로 알립니다.',
      demoKicker: '02 — 라이브 데모', demoT: '먼저 써보고 결정하세요', demoSub: '호치민의 두 가게를 예시로 만든 라이브 데모입니다. 6가지 기능이 모두 작동합니다.',
      demo1meta: '호치민 7군 · 네일 · 속눈썹 · 스파', demo1name: '블룸 네일 & 스파', demo1desc: '3개국어 가격표, 사진 갤러리, 30초 예약폼, 그랩 주소 복사, 매장 QR까지.', demoOpen1: '블룸 네일 데모 열기 →',
      demo2meta: '호치민 1군 · 참숯 돼지 · 한우 갈비', demo2name: '한성 숯불갈비', demo2desc: '점심·저녁 시간대별 예약, 룸 좌석 안내, 3개국어 메뉴판과 예약폼.', demoOpen2: '한성 숯불갈비 데모 열기 →',
      demoNote: '예시 가게 이름·주소·번호는 모두 데모용 가상 정보입니다.',
      showcaseKicker: '04 — 입점 매장 홍보관', showcaseT: '입점 매장 홍보관', showcaseSub: 'SaigonPage로 만든 입점 매장을 지역·업종 태그와 함께 소개합니다.',
      showcaseBenefit: '입점 시 SaigonPage 홍보관에도 함께 노출되어 추가 손님 유입을 돕습니다.',
      showcaseBadge: '입점 매장', showcaseOpen: '페이지 보기 →', showcaseCta: '내 가게도 홍보관에 올리기',
      howKicker: '03 — 진행 순서', howT: '사장님 자료만 보내주시면 끝', howSub: '메시지 한 통에서 라이브 페이지까지, 보통 하루 안에 끝납니다.',
      s1t: '자료 전달', s1d: '상호, 메뉴·가격, 사진 5~10장, 영업시간을 카톡·Zalo·Gmail 중 편한 곳으로 보내주세요.',
      s2t: '24시간 내 제작', s2d: '3개국어 페이지, 예약폼, QR 이미지까지 만들어 검수용 링크를 보내드립니다.',
      s3t: '바로 걸기', s3d: '수정 반영 후 인스타 프로필, 구글맵, 매장 QR에 링크를 걸면 끝.',
      priceKicker: '05 — 가격표', priceT: '가격표', priceSub: '모든 금액은 베트남 동(₫) 기준입니다.',
      plan1name: '기본형', plan1unit: '1회 제작', plan1price: '2,500,000 ₫',
      plan1f1: '24시간 내 납품', plan1f2: '한·베·영 3개국어 전환', plan1f3: '메뉴·가격표 & 사진 갤러리', plan1f4: '30초 예약·문의 폼 (카톡·Zalo·Gmail)', plan1f5: '구글맵 길찾기 · 그랩 주소 복사 · 영업시간', plan1f6: '매장 전용 QR 이미지(PNG)', plan1f7: '구글 리뷰 바로가기 버튼', plan1f8: '상단 이벤트·휴무 공지 배너',
      plan1cta: '기본형으로 신청',
      plan2badge: '추천', plan2name: '기본형 + 월 관리', plan2unit: '1회 제작 + 월 관리 구독 (선택)', plan2price1: '2,500,000 ₫', plan2price2: '500,000 ₫ / 월',
      plan2f1: '기본형 기능 전체 포함', plan2f2: '메뉴·가격·이벤트 수시 수정', plan2f3: '예약 캘린더 시간대 마감 연동', plan2f4: '월간 유입 리포트', plan2cta: '월 관리 포함으로 신청',
      priceNote: '표시된 금액 외 추가 비용은 없습니다. 월 관리는 필요할 때만 붙이는 선택 옵션입니다.',
      applyKicker: '06 — 30초 제작 신청', applyT: '30초 제작 신청', applySub: '아래 4가지만 적고 원하는 채널 버튼을 누르면 신청 내용이 그대로 전송됩니다.',
      lblShop: '상호명', phShop: '예: 블룸 네일 & 스파', lblCat: '업종', phCat: '예: 네일샵 · 식당 · 카페', lblPlan: '플랜',
      optPlan1: '기본형 · 2,500,000 ₫', optPlan1sub: '1회 제작 · 24시간 내 납품',
      optPlan2: '기본형 + 월 관리 · 2,500,000 ₫ + 500,000 ₫/월', optPlan2sub: '수시 수정 + 시간대 마감 연동 + 월간 리포트',
      lblContact: '연락처 (카톡 / Zalo / 전화)', mKakao: '카톡', mZalo: 'Zalo', mPhone: '전화', phContact: '예: 카톡 ID 또는 전화번호',
      lblMemo: '한 줄 메모 (선택)', phMemo: '예: 12월 말 오픈 전에 필요해요',
      sendKakao: '카톡으로 보내기', sendGmail: 'Gmail로 보내기',
      sendNote: '버튼을 누르면 신청 내용이 자동으로 정리됩니다. 카톡은 내용이 복사된 채 채팅방이 열리고, Gmail은 받는 사람과 내용이 미리 채워집니다.',
      contactKicker: '바로 연락', contactT: '질문이 있으면 편하게 연락 주세요', contactDemoT: '라이브 데모 다시 보기',
      contactAreaT: '서비스 지역', contactArea: '베트남 전역 (호치민 · 하노이 · 다낭 · 나트랑 · 푸꾸옥 등)',
      footerNote: '베트남 전역(호치민 · 하노이 · 다낭 · 나트랑 · 푸꾸옥 등) 소상공인을 위한 3개국어 미니 홈페이지',
      errRequired: '상호명, 업종, 연락처를 모두 입력해 주세요.',
      errShop: '상호명을 입력해 주세요.', errCat: '업종을 입력해 주세요.', errContact: '연락처를 입력해 주세요.',
      readyTitle: '신청 내용이 준비됐어요', readySub: '아래 채널 버튼을 누르면 열린 창에 그대로 전달됩니다. 내용은 클립보드에 복사돼 있어요.',
      copyBtn: '내용 복사', copiedBtn: '복사됨 ✓', editBtn: '입력으로 돌아가기',
      toastCopy: '내용을 복사했어요. 열린 창에 붙여넣고 전송을 눌러 주세요.', toastGmail: 'Gmail 작성 창을 열었어요. 확인 후 전송을 눌러 주세요.', toastPopup: '새 창이 차단됐다면 주소창에서 팝업을 허용해 주세요.',
      planLabelBasic: '기본형 (2,500,000 ₫)', planLabelPlus: '기본형 + 월 관리 (2,500,000 ₫ + 500,000 ₫/월)',
      methodKakao: '카톡', methodZalo: 'Zalo', methodPhone: '전화',
      msgHead: '[SaigonPage 제작 신청]', msgShop: '상호명', msgCat: '업종', msgPlan: '플랜', msgContact: '연락처', msgMemo: '메모', msgFrom: 'SaigonPage 랜딩페이지에서 보냄',
      mailSubject: 'SaigonPage 제작 신청'
    },
    vi: {
      title: 'SaigonPage — Trang web mini 3 ngôn ngữ cho tiệm nhỏ toàn Việt Nam',
      desc: 'Trang web mini 3 ngôn ngữ Hàn · Việt · Anh cho tiệm nhỏ toàn Việt Nam (TP.HCM, Hà Nội, Đà Nẵng, Nha Trang, Phú Quốc…) để gắn trên Instagram, Google Maps và mã QR tại tiệm. Gửi thông tin, nhận trang trong 24 giờ. 2.500.000 ₫.',
      skip: 'Chuyển đến nội dung',
      navFeatures: 'Tính năng', navDemo: 'Demo trực tiếp', navHow: 'Cách làm', navPricing: 'Bảng giá', navCta: 'Đăng ký 30 giây',
      heroEyebrow: 'SAIGONPAGE · TOÀN VIỆT NAM',
      heroTitle: 'Trang web mini <em>3 ngôn ngữ</em> để gắn trên Instagram · Google Maps · mã QR tại tiệm',
      heroLead: 'Chỉ cần gửi thông tin tiệm, bạn có trang web hoàn chỉnh <strong>trong 24 giờ</strong>. Nhận làm cho tiệm trên <strong>toàn Việt Nam</strong> — TP.HCM · Hà Nội · Đà Nẵng · Nha Trang · Phú Quốc…: Hàn · Việt · Anh, bảng giá, form đặt lịch 30 giây và mã QR, gói gọn trong một đường link.',
      heroCta1: 'Mở bản demo trực tiếp', heroCta2: 'Đăng ký làm trong 30 giây',
      heroProof: '2.500.000 ₫ một lần · Không phí ẩn · Giao trong 24 giờ',
      chip1: '3 ngôn ngữ KO·VI·EN', chip2: 'Giao trong 24 giờ', chip3: 'Có form đặt lịch & QR', chip4: 'Toàn Việt Nam · TP.HCM · Hà Nội · Đà Nẵng · Nha Trang · Phú Quốc',
      pmTag: 'Quận 7, TP.HCM · Nail · Mi', pmNotice: '🎄 Tuần Giáng sinh: gel + nối mi giảm 10%', pmOpen: '● Đang mở cửa',
      pm1: 'Sơn gel', pm2: 'Sơn gel nghệ thuật', pm3: 'Nối mi', pmCta: 'Đặt lịch 30 giây',
      fb1: 'Chuyển KO · VI · EN', fb2: 'Gửi thông tin → nhận trang', fb3: 'Mã QR của tiệm (PNG)',
      audience: 'Khách Hàn nhắn KakaoTalk, khách Việt nhắn Zalo, khách nước ngoài đọc tiếng Anh — tất cả chỉ với một đường link.',
      featuresKicker: '01 — Tính năng chính', featuresTitle: '6 tính năng chính có trong mỗi trang tiệm', featuresSub: 'Bạn có thể bấm thử cả 6 tính năng ngay trong trang demo.',
      f1t: 'Chuyển đổi Hàn · Việt · Anh', f1d: 'Một nút ở đầu trang đổi ngay 한국어 · Tiếng Việt · English. Bảng giá và form đặt lịch theo đúng ngôn ngữ khách chọn.',
      f2t: 'Bảng giá theo ngành & thư viện ảnh', f2d: 'Thực đơn / bảng giá chia theo mục cùng thư viện ảnh chất lượng cao. Chạm vào ảnh để xem lớn.',
      f3t: 'Form đặt lịch · hỏi đáp 30 giây', f3d: 'Khách điền trong 30 giây, nội dung gửi ngay qua KakaoTalk · Zalo · Gmail. Tùy chọn khóa khung giờ trên lịch.',
      f4t: 'Chỉ đường Google Maps · địa chỉ Grab · giờ mở cửa', f4d: 'Nút chỉ đường Google Maps, sao chép địa chỉ dán vào Grab và trạng thái mở cửa theo giờ TP.HCM.',
      f5t: 'Mã QR riêng của tiệm (PNG) · nút đánh giá Google', f5d: 'Tặng ảnh QR chứa link tiệm để dán lên bàn, quầy thu ngân, Instagram — kèm nút đưa khách đến đánh giá Google.',
      f6t: 'Banner sự kiện · nghỉ lễ đầu trang', f6d: 'Khuyến mãi, nghỉ đột xuất, giờ mở cửa ngày lễ — hiện ngay trên dải banner đầu trang.',
      demoKicker: '02 — Demo trực tiếp', demoT: 'Dùng thử trước khi quyết định', demoSub: 'Hai bản demo trực tiếp cho hai tiệm ở TP.HCM. Cả 6 tính năng đều hoạt động.',
      demo1meta: 'Quận 7, TP.HCM · Nail · Mi · Spa', demo1name: 'Bloom Nail & Spa', demo1desc: 'Bảng giá 3 ngôn ngữ, thư viện ảnh, form đặt lịch 30 giây, sao chép địa chỉ Grab, mã QR tiệm.', demoOpen1: 'Mở demo Bloom Nail →',
      demo2meta: 'Quận 1, TP.HCM · Thịt nướng than hoa · Sườn bò Hàn', demo2name: 'Hanseong BBQ', demo2desc: 'Đặt bàn theo khung giờ trưa · tối, gợi ý phòng riêng, thực đơn và form đặt lịch 3 ngôn ngữ.', demoOpen2: 'Mở demo Hanseong BBQ →',
      demoNote: 'Tên, địa chỉ, số điện thoại của các tiệm là thông tin minh họa cho bản demo.',
      showcaseKicker: '04 — Khu trưng bày tiệm', showcaseT: 'Khu trưng bày tiệm đối tác', showcaseSub: 'Các tiệm đã lên trang cùng SaigonPage, kèm thẻ khu vực và ngành nghề.',
      showcaseBenefit: 'Khi lên trang cùng SaigonPage, tiệm được hiển thị trong Khu trưng bày SaigonPage và giúp thu thêm khách mới.',
      showcaseBadge: 'Tiệm đối tác', showcaseOpen: 'Xem trang →', showcaseCta: 'Đưa tiệm của tôi lên Showcase',
      howKicker: '03 — Cách làm', howT: 'Chỉ cần gửi thông tin tiệm', howSub: 'Từ tin nhắn đến trang trực tuyến, thường trong vòng một ngày.',
      s1t: 'Gửi thông tin', s1d: 'Tên tiệm, thực đơn · giá, 5–10 ảnh và giờ mở cửa — gửi qua KakaoTalk, Zalo hoặc Gmail, kênh nào tiện nhất.',
      s2t: 'Làm trong 24 giờ', s2d: 'Trang 3 ngôn ngữ, form đặt lịch và ảnh QR được làm xong, gửi link để bạn duyệt.',
      s3t: 'Gắn link ngay', s3d: 'Duyệt xong, gắn link vào bio Instagram, Google Maps và mã QR tại tiệm.',
      priceKicker: '05 — Bảng giá', priceT: 'Bảng giá', priceSub: 'Tất cả mức giá tính bằng đồng Việt Nam (₫).',
      plan1name: 'Gói cơ bản', plan1unit: 'Làm 1 lần', plan1price: '2.500.000 ₫',
      plan1f1: 'Giao trong 24 giờ', plan1f2: 'Chuyển đổi Hàn · Việt · Anh', plan1f3: 'Bảng giá & thư viện ảnh', plan1f4: 'Form đặt lịch · hỏi đáp 30 giây (KakaoTalk · Zalo · Gmail)', plan1f5: 'Chỉ đường Google Maps · sao chép địa chỉ Grab · giờ mở cửa', plan1f6: 'Ảnh mã QR riêng của tiệm (PNG)', plan1f7: 'Nút đánh giá Google', plan1f8: 'Banner sự kiện · nghỉ lễ đầu trang',
      plan1cta: 'Đăng ký gói cơ bản',
      plan2badge: 'Đề xuất', plan2name: 'Cơ bản + Quản lý hàng tháng', plan2unit: 'Làm 1 lần + gói quản lý hàng tháng (tùy chọn)', plan2price1: '2.500.000 ₫', plan2price2: '500.000 ₫ / tháng',
      plan2f1: 'Bao gồm toàn bộ gói cơ bản', plan2f2: 'Sửa thực đơn · giá · sự kiện bất cứ lúc nào', plan2f3: 'Đồng bộ khóa khung giờ trên lịch đặt lịch', plan2f4: 'Báo cáo truy cập hàng tháng', plan2cta: 'Đăng ký kèm quản lý hàng tháng',
      priceNote: 'Không phát sinh chi phí ngoài mức giá đã ghi. Quản lý hàng tháng là tùy chọn, chỉ thêm khi bạn cần.',
      applyKicker: '06 — Đăng ký 30 giây', applyT: 'Đăng ký làm trang trong 30 giây', applySub: 'Điền 4 mục dưới đây rồi bấm kênh bạn muốn — nội dung đăng ký được chuyển đi nguyên vẹn.',
      lblShop: 'Tên tiệm', phShop: 'VD: Bloom Nail & Spa', lblCat: 'Ngành nghề', phCat: 'VD: Nail · Nhà hàng · Cà phê', lblPlan: 'Gói',
      optPlan1: 'Gói cơ bản · 2.500.000 ₫', optPlan1sub: 'Làm 1 lần · giao trong 24 giờ',
      optPlan2: 'Cơ bản + Quản lý hàng tháng · 2.500.000 ₫ + 500.000 ₫/tháng', optPlan2sub: 'Sửa bất cứ lúc nào + khóa khung giờ + báo cáo tháng',
      lblContact: 'Thông tin liên hệ (KakaoTalk / Zalo / điện thoại)', mKakao: 'Kakao', mZalo: 'Zalo', mPhone: 'Điện thoại', phContact: 'VD: KakaoTalk ID hoặc số điện thoại',
      lblMemo: 'Ghi chú một dòng (tùy chọn)', phMemo: 'VD: Cần trước cuối tháng 12',
      sendKakao: 'Gửi qua KakaoTalk', sendGmail: 'Gửi qua Gmail',
      sendNote: 'Bấm nút là nội dung đăng ký được soạn sẵn. KakaoTalk mở kèm nội dung đã sao chép; Gmail mở sẵn người nhận và nội dung.',
      contactKicker: 'Liên hệ ngay', contactT: 'Có câu hỏi, cứ nhắn cho chúng tôi', contactDemoT: 'Xem lại demo trực tiếp',
      contactAreaT: 'Khu vực phục vụ', contactArea: 'Toàn Việt Nam (TP.HCM · Hà Nội · Đà Nẵng · Nha Trang · Phú Quốc…)',
      footerNote: 'Trang web mini 3 ngôn ngữ cho tiệm nhỏ trên toàn Việt Nam (TP.HCM · Hà Nội · Đà Nẵng · Nha Trang · Phú Quốc…)',
      errRequired: 'Vui lòng điền tên tiệm, ngành nghề và thông tin liên hệ.',
      errShop: 'Vui lòng điền tên tiệm.', errCat: 'Vui lòng điền ngành nghề.', errContact: 'Vui lòng điền thông tin liên hệ.',
      readyTitle: 'Nội dung đăng ký đã sẵn sàng', readySub: 'Chạm kênh bên dưới để gửi — nội dung đã được sao chép.',
      copyBtn: 'Sao chép nội dung', copiedBtn: 'Đã sao chép ✓', editBtn: 'Sửa lại',
      toastCopy: 'Đã sao chép. Dán vào cửa sổ vừa mở và gửi nhé.', toastGmail: 'Đã mở Gmail với nội dung điền sẵn. Kiểm tra rồi bấm gửi.', toastPopup: 'Nếu cửa sổ mới không mở, hãy cho phép tiện ích bật lên (pop-up).',
      planLabelBasic: 'Gói cơ bản (2.500.000 ₫)', planLabelPlus: 'Cơ bản + Quản lý hàng tháng (2.500.000 ₫ + 500.000 ₫/tháng)',
      methodKakao: 'KakaoTalk', methodZalo: 'Zalo', methodPhone: 'Điện thoại',
      msgHead: '[Đăng ký SaigonPage]', msgShop: 'Tên tiệm', msgCat: 'Ngành nghề', msgPlan: 'Gói', msgContact: 'Liên hệ', msgMemo: 'Ghi chú', msgFrom: 'Gửi từ trang SaigonPage',
      mailSubject: 'Đăng ký SaigonPage'
    },
    en: {
      title: 'SaigonPage — 3-language mini homepages for small shops across Vietnam',
      desc: 'A 3-language mini homepage for Instagram, Google Maps and storefront QR — Korean, Vietnamese and English. Made for small shops across Vietnam (HCMC, Hanoi, Da Nang, Nha Trang, Phu Quoc and more). Send your shop info, get it within 24 hours. 2,500,000 ₫.',
      skip: 'Skip to content',
      navFeatures: 'Features', navDemo: 'Live demo', navHow: 'How it works', navPricing: 'Pricing', navCta: '30-sec apply',
      heroEyebrow: 'SAIGONPAGE · ALL OF VIETNAM',
      heroTitle: 'A <em>3-language mini homepage</em> for your Instagram, Google Maps and storefront QR',
      heroLead: 'Send us your shop info and we deliver <strong>within 24 hours</strong>. We build for shops across <strong>all of Vietnam</strong> — Ho Chi Minh City · Hanoi · Da Nang · Nha Trang · Phu Quoc and more: Korean · Vietnamese · English switching, price list, a 30-second booking form and a storefront QR, all in one link.',
      heroCta1: 'Open the live demo', heroCta2: 'Apply in 30 seconds',
      heroProof: '2,500,000 ₫ one-time · No hidden fees · 24-hour delivery',
      chip1: '3 languages KO·VI·EN', chip2: 'Delivered in 24h', chip3: 'Booking form + QR included', chip4: 'All Vietnam · HCMC · Hanoi · Da Nang · Nha Trang · Phu Quoc',
      pmTag: 'District 7, HCMC · Nails · Lashes', pmNotice: '🎄 Christmas week: gel + lashes 10% off', pmOpen: '● Open now',
      pm1: 'Gel manicure', pm2: 'Gel nail art', pm3: 'Eyelash extensions', pmCta: 'Book in 30 sec',
      fb1: 'KO · VI · EN switch', fb2: 'Send info → get page', fb3: 'Storefront QR PNG',
      audience: 'Korean guests message on KakaoTalk, Vietnamese guests on Zalo, international guests read in English — all from a single link.',
      featuresKicker: '01 — Features', featuresTitle: 'Six essentials built into every shop page', featuresSub: 'All six work for real — try them on the live demos.',
      f1t: 'Korean · Vietnamese · English switch', f1d: 'One tap at the top switches 한국어 · Tiếng Việt · English — menu, prices and the booking form follow the guest’s language.',
      f2t: 'Menu & service price list with photo gallery', f2d: 'Category tabs for your price list and a high-resolution photo gallery. Tap a photo to enlarge it.',
      f3t: '30-second booking & inquiry form', f3d: 'Guests send their booking in 30 seconds and it lands straight in your KakaoTalk · Zalo · Gmail. Optional calendar time-slot closing.',
      f4t: 'Google Maps directions · Grab address · opening hours', f4d: 'One-tap Google Maps directions, a copy-ready address for Grab, and live open/closed status based on Ho Chi Minh time.',
      f5t: 'Storefront QR image (PNG) · Google review button', f5d: 'We give you a QR PNG of your page for tables, the counter or your Instagram bio — plus a button that sends guests to Google reviews.',
      f6t: 'Top banner for events & closures', f6d: 'Promotions, temporary closures and holiday hours announced in a strip right at the top of the page.',
      demoKicker: '02 — Live demo', demoT: 'Try it before you decide', demoSub: 'Two live demo shops in Ho Chi Minh City. All six features work.',
      demo1meta: 'District 7, HCMC · Nails · Lashes · Spa', demo1name: 'Bloom Nail & Spa', demo1desc: '3-language price list, photo gallery, 30-second booking form, Grab address copy and storefront QR.', demoOpen1: 'Open Bloom Nail demo →',
      demo2meta: 'District 1, HCMC · Charcoal pork & Hanwoo ribs', demo2name: 'Hanseong Charcoal BBQ', demo2desc: 'Lunch & dinner time slots, room seating guide, 3-language menu and booking form.', demoOpen2: 'Open Hanseong BBQ demo →',
      demoNote: 'Shop names, addresses and phone numbers on the demo pages are fictional examples.',
      showcaseKicker: '04 — Shop showcase', showcaseT: 'Partner shop showcase', showcaseSub: 'Shops built with SaigonPage, with region and category tags.',
      showcaseBenefit: 'When you join SaigonPage, your shop is also featured in the SaigonPage Showcase to help bring in more customers.',
      showcaseBadge: 'Partner shop', showcaseOpen: 'View page →', showcaseCta: 'Get my shop featured',
      howKicker: '03 — How it works', howT: 'Just send your shop info', howSub: 'From one message to a live page, usually within a day.',
      s1t: 'Send your info', s1d: 'Shop name, menu & prices, 5–10 photos and opening hours — via KakaoTalk, Zalo or Gmail, whichever is easiest.',
      s2t: 'Built within 24 hours', s2d: 'A 3-language page, booking form and QR image are built and a review link is sent to you.',
      s3t: 'Go live', s3d: 'After your review, put the link in your Instagram bio, Google Maps and storefront QR.',
      priceKicker: '05 — Pricing', priceT: 'Simple pricing', priceSub: 'All prices are in Vietnamese Dong (₫).',
      plan1name: 'Basic', plan1unit: 'One-time build', plan1price: '2,500,000 ₫',
      plan1f1: 'Delivered within 24 hours', plan1f2: 'Korean · Vietnamese · English switching', plan1f3: 'Menu / price list & photo gallery', plan1f4: '30-second booking & inquiry form (KakaoTalk · Zalo · Gmail)', plan1f5: 'Google Maps directions · Grab address copy · opening hours', plan1f6: 'Storefront QR image (PNG)', plan1f7: 'Google review shortcut button', plan1f8: 'Top event & closure banner',
      plan1cta: 'Apply with Basic',
      plan2badge: 'Recommended', plan2name: 'Basic + Monthly care', plan2unit: 'One-time build + optional monthly subscription', plan2price1: '2,500,000 ₫', plan2price2: '500,000 ₫ / month',
      plan2f1: 'Everything in Basic', plan2f2: 'Menu, price and event edits anytime', plan2f3: 'Calendar time-slot closing for bookings', plan2f4: 'Monthly traffic report', plan2cta: 'Apply with Monthly care',
      priceNote: 'No extra charges beyond the listed price. Monthly care is optional — add it only if you need it.',
      applyKicker: '06 — Apply', applyT: 'Apply in 30 seconds', applySub: 'Fill in these four fields, then tap the channel you prefer — your application is prepared and sent as-is.',
      lblShop: 'Shop name', phShop: 'e.g. Bloom Nail & Spa', lblCat: 'Category', phCat: 'e.g. Nail salon · Restaurant · Café', lblPlan: 'Plan',
      optPlan1: 'Basic · 2,500,000 ₫', optPlan1sub: 'One-time build · delivered in 24 hours',
      optPlan2: 'Basic + Monthly care · 2,500,000 ₫ + 500,000 ₫/month', optPlan2sub: 'Edits anytime + time-slot closing + monthly report',
      lblContact: 'Contact (KakaoTalk / Zalo / phone)', mKakao: 'KakaoTalk', mZalo: 'Zalo', mPhone: 'Phone', phContact: 'e.g. KakaoTalk ID or phone number',
      lblMemo: 'One-line note (optional)', phMemo: 'e.g. We open at the end of December',
      sendKakao: 'Send via KakaoTalk', sendGmail: 'Send via Gmail',
      sendNote: 'One tap prepares your application. KakaoTalk opens with the message copied; Gmail opens with the recipient and message filled in.',
      contactKicker: 'Get in touch', contactT: 'Questions? Just message us', contactDemoT: 'View the live demos again',
      contactAreaT: 'Service area', contactArea: 'All of Vietnam (HCMC · Hanoi · Da Nang · Nha Trang · Phu Quoc…)',
      footerNote: '3-language mini homepages for small shops across Vietnam (HCMC · Hanoi · Da Nang · Nha Trang · Phu Quoc…)',
      errRequired: 'Please fill in the shop name, category and contact.',
      errShop: 'Please enter your shop name.', errCat: 'Please enter your category.', errContact: 'Please enter your contact.',
      readyTitle: 'Your application is ready', readySub: 'Tap a channel button below to send. The message is copied to your clipboard.',
      copyBtn: 'Copy message', copiedBtn: 'Copied ✓', editBtn: 'Back to edit',
      toastCopy: 'Copied. Paste it into the window that opened and hit send.', toastGmail: 'Gmail compose opened with your message. Review and send.', toastPopup: 'If no window opened, allow pop-ups for this site.',
      planLabelBasic: 'Basic (2,500,000 ₫)', planLabelPlus: 'Basic + Monthly care (2,500,000 ₫ + 500,000 ₫/month)',
      methodKakao: 'KakaoTalk', methodZalo: 'Zalo', methodPhone: 'Phone',
      msgHead: '[SaigonPage application]', msgShop: 'Shop', msgCat: 'Category', msgPlan: 'Plan', msgContact: 'Contact', msgMemo: 'Note', msgFrom: 'Sent from the SaigonPage landing page',
      mailSubject: 'SaigonPage application'
    }
  };

  /* Showcase — partner shops listed in the landing showcase section.
     To feature a new shop, add one object below (slug links to /demo/<slug>; use href for a live page).
     name / region / industry / desc are { ko, vi, en } maps. */
  var SHOWCASE = [
    {
      slug: 'bloom-nail',
      img: '/assets/img/cover-bloom.webp',
      name: { ko: '블룸 네일 & 스파', vi: 'Bloom Nail & Spa', en: 'Bloom Nail & Spa' },
      region: { ko: '호치민 7군', vi: 'Quận 7, TP.HCM', en: 'District 7, HCMC' },
      industry: { ko: '네일 · 속눈썹 · 스파', vi: 'Nail · Mi · Spa', en: 'Nails · Lashes · Spa' },
      desc: {
        ko: '3개국어 가격표, 사진 갤러리, 30초 예약폼, 그랩 주소 복사, 매장 QR까지.',
        vi: 'Bảng giá 3 ngôn ngữ, thư viện ảnh, form đặt lịch 30 giây, sao chép địa chỉ Grab, mã QR tiệm.',
        en: '3-language price list, photo gallery, 30-second booking form, Grab address copy and storefront QR.'
      }
    },
    {
      slug: 'hanseong-bbq',
      img: '/assets/img/cover-bbq.webp',
      name: { ko: '한성 숯불갈비', vi: 'Hanseong BBQ', en: 'Hanseong Charcoal BBQ' },
      region: { ko: '호치민 1군', vi: 'Quận 1, TP.HCM', en: 'District 1, HCMC' },
      industry: { ko: '참숯 돼지 · 한우 갈비', vi: 'Thịt nướng than hoa · Sườn bò Hàn', en: 'Charcoal pork & Hanwoo ribs' },
      desc: {
        ko: '점심·저녁 시간대별 예약, 룸 좌석 안내, 3개국어 메뉴판과 예약폼.',
        vi: 'Đặt bàn theo khung giờ trưa · tối, gợi ý phòng riêng, thực đơn và form đặt lịch 3 ngôn ngữ.',
        en: 'Lunch & dinner time slots, room seating guide, 3-language menu and booking form.'
      }
    }
  ];

  var lang = 'ko';
  var lastMessage = '';

  function t(key) { return (T[lang] && T[lang][key]) || T.ko[key] || ''; }

  function readLang() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q && T[q]) return q;
      var saved = localStorage.getItem(LS_LANG);
      if (saved && T[saved]) return saved;
    } catch (e) {}
    return 'ko';
  }

  function demoHref(slug) {
    return lang === 'ko' ? '/demo/' + slug : '/demo/' + slug + '?lang=' + lang;
  }

  function showcaseHref(shop) {
    if (shop.href) return shop.href;
    return demoHref(shop.slug);
  }

  function renderShowcase() {
    var grid = document.getElementById('showcaseGrid');
    if (!grid) return;
    grid.innerHTML = '';
    SHOWCASE.forEach(function (shop) {
      var pick = function (map) { return (map && (map[lang] || map.ko)) || ''; };
      var card = document.createElement('article');
      card.className = 'showcase-card';

      var media = document.createElement('a');
      media.className = 'showcase-media';
      media.href = showcaseHref(shop);
      media.setAttribute('aria-label', pick(shop.name));
      var img = document.createElement('img');
      img.src = shop.img;
      img.alt = pick(shop.name);
      img.loading = 'lazy';
      media.appendChild(img);
      var badge = document.createElement('span');
      badge.className = 'showcase-badge';
      badge.textContent = t('showcaseBadge');
      media.appendChild(badge);
      card.appendChild(media);

      var body = document.createElement('div');
      body.className = 'showcase-body';

      var tags = document.createElement('div');
      tags.className = 'showcase-tags';
      var regionTag = document.createElement('span');
      regionTag.className = 'showcase-tag is-region';
      regionTag.textContent = pick(shop.region);
      var industryTag = document.createElement('span');
      industryTag.className = 'showcase-tag';
      industryTag.textContent = pick(shop.industry);
      tags.appendChild(regionTag);
      tags.appendChild(industryTag);
      body.appendChild(tags);

      var h3 = document.createElement('h3');
      h3.textContent = pick(shop.name);
      body.appendChild(h3);

      var p = document.createElement('p');
      p.textContent = pick(shop.desc);
      body.appendChild(p);

      var link = document.createElement('a');
      link.className = 'btn btn-dark btn-sm showcase-link';
      link.href = showcaseHref(shop);
      link.textContent = t('showcaseOpen');
      body.appendChild(link);

      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  function applyLang(next) {
    lang = T[next] ? next : 'ko';
    document.documentElement.lang = lang;
    document.title = t('title');
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t('desc'));

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    document.querySelectorAll('.lang button[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    document.querySelectorAll('a[href^="/demo/"]').forEach(function (a) {
      var m = a.getAttribute('href').match(/^\/demo\/([a-z0-9-]+)/);
      if (m) a.setAttribute('href', demoHref(m[1]));
    });
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      if (a.getAttribute('href') === '#apply') a.setAttribute('href', '#apply');
    });
    renderShowcase();
    try { localStorage.setItem(LS_LANG, lang); } catch (e) {}

    // re-render ready panel labels if visible
    if (readyBox && !readyBox.hidden) renderReady();
    if (formError && !formError.hidden) formError.hidden = true;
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

  var toastEl, toastTimer;
  function toast(msg) {
    if (!toastEl) toastEl = document.getElementById('toast');
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 4200);
  }

  /* ───────── application form ───────── */
  var form, readyBox, formError;
  var fields = {
    shop: null, cat: null, contact: null, memo: null,
    planRadios: null, methodRadios: null
  };

  function getPlan() {
    var r = form.querySelector('input[name="plan"]:checked');
    return r ? r.value : 'basic';
  }
  function getMethod() {
    var r = form.querySelector('input[name="method"]:checked');
    return r ? r.value : 'kakao';
  }

  function buildMessage() {
    var shop = fields.shop.value.trim();
    var cat = fields.cat.value.trim();
    var contact = fields.contact.value.trim();
    var memo = fields.memo.value.trim();
    var plan = getPlan() === 'plus' ? t('planLabelPlus') : t('planLabelBasic');
    var method = getMethod();
    var methodLabel = method === 'kakao' ? t('methodKakao') : method === 'zalo' ? t('methodZalo') : t('methodPhone');
    var lines = [
      t('msgHead'),
      '· ' + t('msgShop') + ': ' + shop,
      '· ' + t('msgCat') + ': ' + cat,
      '· ' + t('msgPlan') + ': ' + plan,
      '· ' + t('msgContact') + ': ' + methodLabel + ' ' + contact
    ];
    if (memo) lines.push('· ' + t('msgMemo') + ': ' + memo);
    return lines.join('\n');
  }

  function validate() {
    var errs = [];
    [['shop', 'errShop'], ['cat', 'errCat'], ['contact', 'errContact']].forEach(function (pair) {
      var el = fields[pair[0]];
      var bad = !el.value.trim();
      el.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (bad) errs.push(t(pair[1]));
    });
    if (errs.length) {
      formError.textContent = errs.join(' ');
      formError.hidden = false;
      var first = form.querySelector('[aria-invalid="true"]');
      if (first) first.focus();
      return false;
    }
    formError.hidden = true;
    return true;
  }

  function buildMailUrl(message, shop) {
    var subject = t('mailSubject') + (shop ? ' — ' + shop : '');
    return 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(CONTACT.gmail) +
      '&su=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message);
  }

  function channelUrl(channel, message) {
    if (channel === 'gmail') return buildMailUrl(message, fields.shop.value.trim());
    return CONTACT.kakaoUrl;
  }

  function sendVia(channel) {
    if (!validate()) return;
    lastMessage = buildMessage();
    var url = channelUrl(channel, lastMessage);
    // open synchronously inside the user gesture
    var win = window.open(url, '_blank', 'noopener');
    if (channel === 'gmail') {
      toast(t('toastGmail'));
    } else {
      copyText(lastMessage).then(function (ok) {
        toast(ok ? t('toastCopy') : t('toastPopup'));
      });
      if (!win) toast(t('toastPopup'));
    }
    renderReady();
    readyBox.hidden = false;
    if (readyBox.scrollIntoView) {
      try { readyBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
    }
  }

  function renderReady() {
    readyBox.innerHTML = '';
    var h = document.createElement('div');
    h.className = 'ready-head';
    var strong = document.createElement('strong');
    strong.textContent = t('readyTitle');
    var sub = document.createElement('p');
    sub.textContent = t('readySub');
    h.appendChild(strong);
    h.appendChild(sub);
    readyBox.appendChild(h);

    var pre = document.createElement('pre');
    pre.className = 'ready-msg';
    pre.textContent = lastMessage;
    readyBox.appendChild(pre);

    var actions = document.createElement('div');
    actions.className = 'ready-actions';

    var copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn btn-ghost btn-sm';
    copyBtn.textContent = t('copyBtn');
    copyBtn.addEventListener('click', function () {
      copyText(lastMessage).then(function () {
        copyBtn.textContent = t('copiedBtn');
        toast(t('toastCopy'));
        setTimeout(function () { copyBtn.textContent = t('copyBtn'); }, 2200);
      });
    });
    actions.appendChild(copyBtn);

    [['kakao', 'btn-kakao', 'sendKakao'], ['gmail', 'btn-gmail', 'sendGmail']].forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn btn-sm send-btn ' + c[1];
      b.textContent = t(c[2]);
      b.setAttribute('data-send', c[0]);
      b.addEventListener('click', function () { sendVia(c[0]); });
      actions.appendChild(b);
    });
    readyBox.appendChild(actions);
  }

  function initForm() {
    form = document.getElementById('applyForm');
    if (!form) return;
    fields.shop = document.getElementById('f-shop');
    fields.cat = document.getElementById('f-cat');
    fields.contact = document.getElementById('f-contact');
    fields.memo = document.getElementById('f-memo');
    formError = document.getElementById('formError');

    readyBox = document.createElement('div');
    readyBox.className = 'ready';
    readyBox.id = 'applyReady';
    readyBox.hidden = true;
    form.appendChild(readyBox);

    form.querySelectorAll('.send-btn').forEach(function (b) {
      b.addEventListener('click', function () { sendVia(b.getAttribute('data-send')); });
    });
    [fields.shop, fields.cat, fields.contact].forEach(function (el) {
      el.addEventListener('input', function () {
        if (el.value.trim()) el.setAttribute('aria-invalid', 'false');
        if (formError) formError.hidden = true;
      });
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); });

    // pricing plan buttons
    document.querySelectorAll('.price-cta').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var plan = btn.getAttribute('data-plan');
        var radio = form.querySelector('input[name="plan"][value="' + plan + '"]');
        if (radio) radio.checked = true;
        syncPlanButtons();
        var apply = document.getElementById('apply');
        if (apply) apply.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(function () { if (fields.shop) fields.shop.focus({ preventScroll: true }); }, 450);
      });
    });
    form.querySelectorAll('input[name="plan"]').forEach(function (r) {
      r.addEventListener('change', syncPlanButtons);
    });
    syncPlanButtons();
  }

  function syncPlanButtons() {
    var plan = getPlan();
    document.querySelectorAll('.price-cta').forEach(function (b) {
      b.classList.toggle('is-picked', b.getAttribute('data-plan') === plan);
    });
  }

  function init() {
    lang = readLang();
    toastEl = document.getElementById('toast');
    document.querySelectorAll('.lang button[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
    });
    initForm();
    applyLang(lang);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
