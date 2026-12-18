import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState(sectionIds[0]);

  useEffect(() => {
    const updateActiveSection = () => {
      const offset = window.scrollY + 180;
      let current = sectionIds[0];
      sectionIds.forEach((id) => {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= offset) current = id;
      });
      setActiveSection(current);
    };
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    updateActiveSection();
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, [sectionIds]);

  return activeSection;
}
