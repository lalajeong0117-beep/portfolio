import { Link } from 'react-router-dom';
import SeoHead from '@/components/common/SeoHead';

function NotFound() {
  return (
    <>
      <SeoHead title="페이지를 찾을 수 없습니다" />
      <section style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>404</h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
          요청하신 페이지를 찾을 수 없습니다.
        </p>
        <Link to="/" style={{ color: 'var(--color-primary)' }}>
          홈으로 돌아가기
        </Link>
      </section>
    </>
  );
}

export default NotFound;
