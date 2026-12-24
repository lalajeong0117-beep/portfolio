import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolioData';
import './IndexSection.css';

gsap.registerPlugin(ScrollTrigger);

function IndexSection() {
  const sectionRef = useRef(null);
  const { indexSection } = portfolioData;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.index-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleItemClick = (e, href) => {
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="index-section"
      aria-labelledby="index-heading"
    >
      <div className="index-section__inner">
        <h2 id="index-heading" className="index-section__title index-reveal">
          {indexSection.title}
        </h2>

        <div className="index-section__groups">
          {indexSection.groups.map((group) => (
            <div key={group.number} className="index-section__group index-reveal">
              <span className="index-section__number" aria-hidden="true">
                {group.number}
              </span>
              <h3 className="index-section__category">
                <span className="sr-only">{group.number} </span>
                {group.category}
              </h3>

              <ul className="index-section__list">
                {group.items.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="index-section__item-link"
                      onClick={(e) => handleItemClick(e, item.href)}
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default IndexSection;
