function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--color-border)',
        padding: '1.5rem 1.25rem',
        textAlign: 'center',
        color: 'var(--color-text-muted)',
        fontSize: '0.875rem',
      }}
    >
      <p>© {new Date().getFullYear()} Portfolio. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
