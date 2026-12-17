# BuildMate (빌드메이트) v1.5

공학 프로젝트와 과학 탐구의 설계, 준비, 기록을 지원하는 고등학교 정보 과목 프로젝트 웹앱입니다.

**웹앱 시연:** https://buildmate-school.vercel.app/?v=1.5

## 기능

- 공학 프로젝트 템플릿 4개와 비상교육 2022 개정 과학탐구실험 1·2 연계 탐구 템플릿 9개
- 기능을 선택하면 필요한 전자부품과 수량을 추천하고, 보유 부품 및 가상 교내 재고와 비교
- 전자부품 백과사전 25종, 보유 부품 관리, 제작 가이드, 프로젝트 저장
- 조작·종속·통제 변인과 가설 설정, 준비물 및 대체 도구 확인
- 반복 측정값 입력, 평균 계산, 그래프 시각화, 심화 질문 추천
- 탐구 보고서 미리보기 및 HTML 다운로드 (브라우저에서 인쇄/PDF 저장 가능)

## 파일 구성

| 파일 | 내용 |
| --- | --- |
| `index.html` | 웹앱의 HTML 화면 구조 |
| `styles.css` | 색상, 레이아웃, 카드, 반응형 디자인 |
| `app.js` | 전자부품·프로젝트 데이터, 추천 및 매칭 계산, 화면 생성, 기록·시각화·보고서 |
| `README.md` | 프로젝트 설명과 실행·배포 안내 |

원래 배포 버전의 HTML 내 CSS와 JavaScript를 각각 파일로 분리했습니다. 기능이나 데이터는 변경하지 않았으며, SVG 일러스트도 JavaScript에 포함되어 있습니다.

## 실행 방법

모든 파일을 같은 폴더에 둔 다음 `index.html`을 웹 브라우저에서 열면 됩니다. 별도 설치, 서버, API 키는 필요 없습니다.

## GitHub Pages에 게시

1. GitHub에서 새 저장소를 생성합니다. 예: `BuildMate`.
2. 이 폴더의 파일 4개를 모두 저장소의 최상위 위치에 업로드하고 커밋합니다. ZIP 파일 자체를 올리지 않습니다.
3. 저장소의 Settings → Pages에서 Source를 Deploy from a branch로 설정합니다.
4. 브랜치 `main`과 폴더 `/(root)`를 선택한 뒤 Save를 누릅니다.
5. 배포가 완료되면 Pages에 표시된 사이트 URL을 확인합니다. 학교에서 소스 코드 링크를 요구하면 저장소 URL도 함께 제출할 수 있습니다.

공식 안내: [파일 업로드](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository), [GitHub Pages 게시 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 구현 방식 및 한계

- HTML, CSS, 순수 JavaScript로 구현했습니다. 데이터는 브라우저의 localStorage에 저장됩니다. 다른 브라우저나 다른 도메인에서는 기존 저장 내역이 자동으로 공유되지 않습니다.
- 부품 가격과 교내 재고는 교육용 가상 데이터이며, 실제 구매·대여와 연동되지 않습니다.
- 부품 추천과 준비율은 필요한 부품 수량을 비교하는 방식이며 실제 회로 호환성을 보장하지 않습니다.
- 실험 준비물과 절차는 교과서의 활동 주제를 참고해 별도로 작성한 탐구 설계 예시입니다. 실제 장비 사양 및 안전 수칙은 교사와 확인해야 합니다.
- 기록되지 않은 실험 결과는 생성하지 않습니다. 측정값과 해석은 사용자가 직접 입력합니다.

## 교과서 연계 출처

비상교육, 2022 개정 과학탐구실험 1·2. 교과서 공식 소개 자료의 목차와 활동 페이지를 참고했습니다.

[비바샘 공식 자료](https://dn.vivasam.com/vs/promotion2022/830/index/download/22%EA%B0%9C%EC%A0%95_%EA%B3%BC%ED%95%99%ED%83%90%EA%B5%AC%EC%8B%A4%ED%97%981%2C2%20%ED%86%B5%ED%95%A9.pdf#page=4)
