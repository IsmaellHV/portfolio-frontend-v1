import './Style.scss';
import { useLayoutEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { NavBar } from './NavBar/View';
import { Outlet } from 'react-router-dom';
import { RootState } from '../../../shared/Infraestructure/AdapterStore';

export const View = () => {
  const language = useSelector((state: RootState) => state.language);
  const archiveRef = useRef<HTMLDivElement>(null);

  // Versión archivada: estuvo en ismaelhv.com hasta el 21 feb 2026, cuando la reemplazó la v2.
  useLayoutEffect(() => {
    const bar = archiveRef.current;
    if (!bar) return;
    const set = () => document.documentElement.style.setProperty('--archive-h', `${bar.offsetHeight}px`);
    set();
    const observer = new ResizeObserver(set);
    observer.observe(bar);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="master">
      <header className="master-header">
        <div className="master-archive" ref={archiveRef}>
          <span>{language.global.archiveNotice}</span>
          <a href={language.global.archiveUrl}>{language.global.archiveLink}</a>
        </div>
        <div className="master-header-nav">
          <NavBar />
        </div>
      </header>
      <section className="master-main">
        <Outlet />
      </section>
    </main>
  );
};
