import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// 배포 주소(사이트 base URL)는 여기 한 곳에서만 관리합니다.
// 다른 주소로 배포할 때는 코드 수정 없이 VITE_SITE_URL 환경변수로 덮어쓰면 됩니다.
const DEFAULT_SITE_URL = 'https://namhabeen.github.io/portfolio-site/';

/**
 * index.html 안의 `%SITE_URL%` 자리표시자를 절대 URL(끝에 / 포함)로 치환한다.
 * og:url, canonical, og:image 처럼 크롤러가 읽는 값은 상대경로면 미리보기가
 * 깨지므로 빌드 시점에 절대 URL로 박아 넣는다.
 */
function siteUrlPlugin(siteUrl) {
  return {
    name: 'site-url',
    // Vite가 HTML 속성의 URL을 해석하기 전에 치환해야 하므로 'pre' 단계에서 실행한다.
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replaceAll('%SITE_URL%', siteUrl),
    },
    buildStart() {
      if (!existsSync(resolve(__dirname, 'public/og-image.png'))) {
        this.warn('public/og-image.png가 없습니다. 링크 미리보기용 1200x630 이미지를 추가해주세요.');
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const siteUrl = (env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/*$/, '/');

  return {
    plugins: [react(), siteUrlPlugin(siteUrl)],
    // base를 상대경로('./')로 지정해두면 레포 이름이 뭐든(예: username.github.io/repo-name)
    // 별도 수정 없이 그대로 배포됩니다. ?company=슬러그 쿼리가 붙어도 같은 index.html이 열립니다.
    base: './',
  };
});
