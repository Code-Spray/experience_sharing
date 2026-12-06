import { useState } from 'react';
import { BookOpen, GraduationCap, Menu, PenSquare, User, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import './Header.css';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand-link" onClick={closeMenu}>
          <span className="brand-icon" aria-hidden="true">
            <BookOpen size={20} />
          </span>
          <span>خِبرة</span>
        </Link>

        <button
          type="button"
          className="menu-toggle-btn"
          aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="side-menu-backdrop" onClick={closeMenu} aria-hidden="true" />
      )}

      <aside className={`side-drawer ${menuOpen ? 'is-open' : ''}`} aria-label="القائمة الجانبية">
        <div className="side-drawer-header">
          <span className="side-drawer-title">القائمة</span>
          <button
            type="button"
            className="menu-toggle-btn"
            aria-label="إغلاق القائمة"
            onClick={closeMenu}
          >
            <X size={22} />
          </button>
        </div>

        <nav className="side-drawer-nav" aria-label="التنقل الرئيسي">
          <NavLink to="/" end className="side-nav-link" onClick={closeMenu}>
            <BookOpen size={18} />
            <span>التجارب</span>
          </NavLink>
          <NavLink to="/courses" className="side-nav-link" onClick={closeMenu}>
            <GraduationCap size={18} />
            <span>كورسات مجانية</span>
          </NavLink>
          <NavLink to="/profile" className="side-nav-link" onClick={closeMenu}>
            <User size={18} />
            <span>الملف الشخصي</span>
          </NavLink>
          <Link to="/share" className="btn btn-primary side-share-btn" onClick={closeMenu}>
            <PenSquare size={17} />
            <span>شارك تجربتك</span>
          </Link>
        </nav>
      </aside>
    </header>
  );
}
