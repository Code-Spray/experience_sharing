import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const CATEGORY_LINKS = [
  { to: '/?category=job', label: 'تجربة شغل', icon: 'work' },
  { to: '/?category=internship', label: 'إنترنشيب', icon: 'badge' },
  { to: '/?category=courses', label: 'كورسات ومسارات', icon: 'menu_book' },
  { to: '/?category=resources', label: 'مواقع ويوتيوب', icon: 'language' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-30 bg-surface-container-lowest border-b border-outline-variant">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
        >
          <span className="w-9 h-9 rounded bg-primary text-on-primary inline-flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              menu_book
            </span>
          </span>
          <span className="font-headline text-title-lg text-on-surface">خِبرة</span>
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          aria-expanded={menuOpen}
          className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-low border border-outline-variant text-on-surface hover:border-outline hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            {menuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-on-surface/40"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="القائمة الجانبية"
        className={`fixed top-0 left-0 bottom-0 z-50 w-72 max-w-[82vw] bg-surface-container-lowest border-r border-outline-variant p-5 flex flex-col gap-4 overflow-y-auto transition-transform duration-200 ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between pb-3 border-b border-outline-variant">
          <span className="font-headline text-title-md text-on-surface">القائمة</span>
          <button
            type="button"
            onClick={closeMenu}
            aria-label="إغلاق القائمة"
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface-container-low border border-outline-variant text-on-surface-variant hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <nav aria-label="التنقل الرئيسي" className="flex flex-col gap-1.5">
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive
                ? 'flex items-center gap-2.5 px-4 py-2.5 rounded bg-surface-container-low text-primary font-label text-label-lg border border-outline-variant'
                : 'flex items-center gap-2.5 px-4 py-2.5 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low font-label text-label-lg transition-colors'
            }
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              menu_book
            </span>
            <span>التجارب</span>
          </NavLink>

          <NavLink
            to="/courses"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive
                ? 'flex items-center gap-2.5 px-4 py-2.5 rounded bg-surface-container-low text-primary font-label text-label-lg border border-outline-variant'
                : 'flex items-center gap-2.5 px-4 py-2.5 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low font-label text-label-lg transition-colors'
            }
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              school
            </span>
            <span>الكورسات</span>
          </NavLink>

          <div className="pt-3 mt-2 border-t border-outline-variant flex flex-col gap-1">
            <span className="px-4 py-1 font-label text-label-md text-on-surface-variant">
              التصنيفات
            </span>
            {CATEGORY_LINKS.map((cat) => (
              <Link
                key={cat.to}
                to={cat.to}
                onClick={closeMenu}
                className="flex items-center gap-2.5 px-4 py-2 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low font-label text-label-md transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {cat.icon}
                </span>
                <span>{cat.label}</span>
              </Link>
            ))}
          </div>

          <Link
            to="/share"
            onClick={closeMenu}
            className="mt-4 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg transition-colors hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              edit_square
            </span>
            <span>إضافة تجربة</span>
          </Link>
        </nav>
      </aside>
    </header>
  );
}
