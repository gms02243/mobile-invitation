# 모바일 청첩장

React + TypeScript + Vite 기반 모바일 청첩장입니다.

## 로컬 실행

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

http://127.0.0.1:5173/mobile-invitation/ 에서 확인할 수 있습니다.

## 네이버 지도 설정

오시는 길은 신규 NAVER Cloud Maps의 Web Dynamic Map API를 사용합니다.
클라이언트 ID는 `src/naverMaps.ts`의 `NAVER_MAP_CLIENT_ID`에 설정되어 있으며,
지도 중심과 예식장 마커 좌표는 `src/data.ts`의 `location.lat`, `location.lng`를 사용합니다.

네이버 클라우드 콘솔의 Maps 애플리케이션에서 다음 항목을 설정해야 합니다.

- 해당 클라이언트 ID의 **Dynamic Map** API 활성화
- **Web 서비스 URL**에 실제 사용하는 주소 등록:
  - `http://127.0.0.1:5173`
  - `http://localhost:5173`
  - `https://gms02243.github.io`

클라이언트 Secret은 브라우저 코드에 사용하지 않습니다.
인증이나 네트워크 오류가 발생하면 지도 영역에 안내 문구가 표시되며,
하단의 네이버 지도 길찾기 링크는 계속 사용할 수 있습니다.

공식 문서: https://navermaps.github.io/maps.js.ncp/docs/tutorial-2-Getting-Started.html

## 초기 템플릿 참고

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
