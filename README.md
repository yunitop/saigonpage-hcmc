# SaigonPage — 베트남 전역 소상공인 3개국어 미니 홈페이지

베트남 전역(호치민 · 하노이 · 다낭 · 나트랑 · 푸꾸옥 등) 소상공인을 위한 **3개국어(한·베·영) 미니 홈페이지 풀세트** 공개 데모와 판매 신청 랜드페이지. 정적 사이트(서버리스 함수 0)로 GitHub `yunitop/saigonpage-hcmc` → Vercel에 자동 배포된다. 브랜드는 **SaigonPage** 단독 표기이며, 회사명·사무실 주소·전화번호·Zalo 번호는 노출하지 않는다.

- 라이브: https://saigonpage-hcmc.vercel.app/
- 데모 1: https://saigonpage-hcmc.vercel.app/demo/bloom-nail (블룸 네일 & 스파 · 호치민 7군)
- 데모 2: https://saigonpage-hcmc.vercel.app/demo/hanseong-bbq (한성 숯불갈비 · 호치민 1군)

## 구성

| 경로 | 내용 |
|---|---|
| `index.html` · `styles.css` · `app.js` | 판매 랜드페이지 (`/`) — KO/VI/EN 전환, 6가지 기능, 라이브 데모 링크, **입점 매장 홍보관(Showcase)**, 가격표(2,500,000 ₫ / 월 500,000 ₫), 30초 제작 신청 폼(카톡·Gmail) |
| `demo/bloom-nail.html` · `demo/data-bloom-nail.js` | 데모 1 — 메뉴·가격표, 사진 6장, 예약폼, 날짜·시간대 마감, 그랩 주소, QR, 리뷰 버튼 |
| `demo/hanseong-bbq.html` · `demo/data-hanseong-bbq.js` | 데모 2 — 메뉴판, 사진 6장, 인원·좌석(홀/룸 A/룸 B) 예약폼, 점심·저녁 시간대, 그랩 주소, QR, 리뷰 버튼 |
| `demo/demo.js` · `demo/demo.css` | 두 데모가 함께 쓰는 렌더러(바닐라 JS, 의존성 0) — 3개국어, 예약·문의, 시간대 마감(localStorage), 라이트박스, 토스트 |
| `assets/img/*.webp` | 데모용 가게 사진 14장(생성 이미지) |
| `assets/qr/*.png` | 데모 2곳의 매장 전용 QR PNG (데모 URL 인코딩) |
| `vercel.json` | `cleanUrls: true`, `/assets/*` 캐시 |

## 데모의 6가지 기능 (두 데모 모두 동작)

1. **한·베·영 3개국어 전환** — 상단 `KO / VI / EN` (선택은 `localStorage`, `?lang=vi` 링크 지원)
2. **메뉴·시술 가격표 & 사진 갤러리** — 카테고리 탭 필터, 사진 클릭 시 라이트박스
3. **30초 예약·문의 폼** — 예약/문의 모드, 날짜 7일 · 30분 단위 시간대(지난 시간·이미 예약된 시간대 `마감`), 인원·좌석(고깃집), 보낸 내용을 카톡 · Gmail로 전송(전송 전 내용은 클립보드에 복사). 예약을 전송하면 그 시간대가 `마감`으로 바뀐다(브라우저 `localStorage`).
4. **구글맵 길찾기 + 그랩 주소 복사 + 영업시간** — 호치민 시간(UTC+7) 기준 실시간 영업 상태, 요일별 영업시간 표
5. **매장 전용 QR PNG + 구글 리뷰 버튼** — QR 다운로드(`assets/qr/*.png`), 리뷰 링크
6. **상단 이벤트·휴무 공지 배너** — 닫기 가능

랜딩페이지에는 입점 매장을 지역·업종 태그와 함께 보여주는 **입점 매장 홍보관(Showcase)** 섹션이 있다 — "입점 시 SaigonPage 홍보관에도 함께 노출되어 추가 손님 유입을 돕습니다" 문구 포함, `SHOWCASE` 배열에 카드를 추가하면 자동 반영.

## 신청·예약 전송 경로

정적 사이트라 백엔드 없이 **카톡 · Gmail**로 연결한다.

- KakaoTalk 채널: https://pf.kakao.com/_cxlxibX/chat (`yunitop30`)
- Gmail: `yunitop@gmail.com` (Gmail 작성 링크 `mail.google.com/mail/?view=cm&fs=1&to=...&su=...&body=...`)
- 데모의 예약·문의도 같은 SaigonPage 채널(카톡 · Gmail)로 전달된다(데모 화면에 안내 문구 표시). 전송 전에 내용이 클립보드에 복사된다.

## 로컬 미리보기

```bash
cd saigonpage-hcmc
python3 -m http.server 4173
# http://localhost:4173/  ·  /demo/bloom-nail  ·  /demo/hanseong-bbq
```

`cleanUrls`는 Vercel에서만 적용되므로 로컬에서는 `/demo/bloom-nail.html`로 연다.

## 수정 가이드

- 가격·문구·기능 설명: `app.js`의 `T.ko / T.vi / T.en` 사전과 `index.html`의 `data-i18n` 키
- 데모 가게 정보(이름·주소·영업시간·메뉴·사진·공지): `demo/data-*.js` 하나만 고치면 된다.
- 입점 매장 홍보관 카드 추가: `app.js`의 `SHOWCASE` 배열에 `{ slug | href, img, name, region, industry, desc }` 객체 하나만 추가하면 KO/VI/EN 카드가 자동 렌더링된다(현재는 데모 2곳 등록).
- 실제 가게용 페이지 만들기: `demo/data-<가게>.js` 복사 → 값 교체 → `demo/<가게>.html` 복사 → `assets/qr/qr-<가게>.png` 새 URL로 재생성. 실제 전송은 그 가게의 카톡 채널·Gmail 주소로 바꾼다(`demo/demo.js`의 `CONTACT`).
- QR 재생성: `python3 -c "import qrcode; ..."` (qrcode 라이브러리).

## 검증

`work/saigonpage-hcmc-verify/verify.mjs` — Playwright(headless Chromium)로 라이브 URL에서 데스크톱(1440×900)·모바일(375×812) 렌더링, KO/VI/EN 전환, 2개 데모의 6가지 기능, 랜드페이지 신청 폼(Gmail/Kakao 링크 생성), 입점 매장 홍보관(카드 2곳·지역/업종 태그·혜택 문구·KO/VI/EN 전환), 브랜드·지역 문구(베트남 전역, 회사명·전화번호·주소·Zalo 링크 미노출)를 검사한다. 로컬 결과 128/128 · 라이브 결과 128/128 통과.

```bash
cd work/saigonpage-hcmc-verify
LD_LIBRARY_PATH=/workspace/.tools/sysroot/usr/lib/x86_64-linux-gnu \
  /workspace/.tools/node-v20.18.1-linux-x64/bin/node verify.mjs --url https://saigonpage-hcmc.vercel.app --no-shots
```
