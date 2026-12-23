import './Header.css';

const NAV_ITEMS = [
  { label: 'WHO AM I', href: '#about' },
  { label: 'WHAT I MADE', href: '#projects' },
  { label: 'CONTACT ME', href: '#contact' },
];

function Header() {
  const handleNavClick = (e, href) => {
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="site-header">
      <nav className="site-header__nav" aria-label="주 메뉴">
        <ul className="site-header__list">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="site-header__link"
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
