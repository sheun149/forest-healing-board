# 산림치유 공고 보드

전국 산림치유 교수·강사·센터 채용 공고를 한눈에 보는 독립 웹앱(GitHub Pages).

- 라이브: <https://sheun149.github.io/forest-healing-board/>
- 저장소: <https://github.com/sheun149/forest-healing-board>

## 파일 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 화면(HTML/CSS/JS). 데이터는 읽기만 한다 |
| `data.js` | 공고 데이터(`window.FH_DATA = { baseDate, items }`) |
| `manifest.webmanifest` | PWA 매니페스트(홈 화면 추가) |
| `icons/` | 앱 아이콘 (`icon-192.png`, `icon-512.png`, `apple-touch-icon.png`) |

## 매일 09:00 자동 갱신 방법

`data.js` 한 파일만 바꾸면 된다. `index.html`은 고칠 필요 없다.

1. `window.FH_DATA.baseDate`를 기준일(`'YYYY-MM-DD'`)로 바꾼다.
   헤더의 `12.31 목 기준`과 안내 문구의 기준일이 자동으로 바뀐다.
2. `window.FH_DATA.items` 배열을 새 목록으로 바꾼다. 항목 한 개의 형태:

```js
{ id:'jeonbuk-p', cat:'professor', region:'jeolla', status:'open', rank:1, dday:'D-4', tone:'amber',
  heading:'전북대학교 농업생명과학대학 초빙교원 1차 (산림환경과학과)',
  sub:'농업생명과학대학 초빙교원 1차 · 산림환경과학과 4명 등',
  rowTitle:'전북대학교 농업생명과학대학 초빙교원 1차',
  rowSub:'산림환경과학과 4명 등 · 초빙교원 1차',
  period:'~ 2027.01.04 18:00',
  dlLabel:'마감', dlValue:'2027.01.04 18:00',
  facts:[['지역','전라'],['소속','농업생명과학대학'],['모집','초빙교원 1차 · 산림환경과학과 4명 등'],['마감','2027.01.04 18:00']],
  url:'https://jobs.ac.kr/recruit-detail/2017538', source:'JOBS.ac.kr' }
```

- `cat`: `professor` | `lecturer` | `center`
- `region`: `capital` | `chungcheong` | `gangwon` | `jeolla` | `gyeongsang` | `jeju`
- `status`: `open`(접수중) | `upcoming`(접수예정) | `always`(상시) | `closed`(마감) | `ref`(참고)
- `tone`: `''` | `amber` | `red` (D-day 강조색)
- `id`는 항목마다 고유해야 한다. 방문자 브라우저의 `localStorage`(`fh.star.{id}`, `fh.state.{id}`, `fh.memo.{id}`)가 이 id를 키로 쓰기 때문이다. 이미 있는 공고의 id는 바꾸지 않는다.

3. 커밋 후 `main`에 푸시하면 GitHub Pages에 1분 안팎으로 반영된다.

```bash
git add data.js && git commit -m "chore: update forest-healing board data (YYYY-MM-DD)" && git push
```

## 방문자 데이터

관심(별표)·진행 상태·메모는 서버 없이 각 방문자 브라우저의 `localStorage`에만 저장된다.
탭·지역·마감 숨기기는 `sessionStorage`에 임시로 기억한다.
