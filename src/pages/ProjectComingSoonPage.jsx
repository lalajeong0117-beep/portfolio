import { Link } from 'react-router-dom';
import SeoHead from '@/components/common/SeoHead';

function ProjectComingSoonPage({ title }) {
  return (
    <>
      <SeoHead title={`${title} — PROJECT`} />
      <section
        style={{
          minHeight: '80vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '4rem 1.25rem',
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-roboto)',
            fontSize: 'clamp(2rem, 3vw, 48px)',
            fontWeight: 600,
            color: 'var(--color-primary)',
            marginBottom: '1rem',
          }}
        >
          {title}
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '18px',
            fontWeight: 300,
            color: 'var(--main-font-color)',
            marginBottom: '2rem',
          }}
        >
          상세 서브페이지가 곧 업데이트될 예정입니다.
        </p>
        <Link
          to="/#projects"
          style={{
            padding: '10px 24px',
            borderRadius: '9999px',
            border: '1px solid #cdcdcd',
            color: 'var(--main-font-color)',
            fontFamily: 'var(--font-roboto)',
            fontSize: '16px',
            fontWeight: 500,
          }}
        >
          ← BACK TO WHAT I MADE
        </Link>
      </section>
    </>
  );
}

export default ProjectComingSoonPage;
