import { useEffect } from 'react';

/**
 * 페이지별 동적 SEO 메타태그(title, description, canonical)를 관리하는 컴포넌트
 */
function SeoHead({ title, description, canonicalPath = '/' }) {
  useEffect(() => {
    const baseTitle = import.meta.env.VITE_SITE_TITLE || '개발자 포트폴리오';
    const siteUrl = import.meta.env.VITE_SITE_URL || '';

    document.title = title ? `${title} | ${baseTitle}` : baseTitle;

    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);
    }

    if (siteUrl) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', `${siteUrl}${canonicalPath}`);
    }
  }, [title, description, canonicalPath]);

  return null;
}

export default SeoHead;
