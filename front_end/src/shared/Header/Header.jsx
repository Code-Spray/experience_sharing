import { Link, NavLink } from 'react-router-dom';

export function Header() {
  return (
    <header className="sticky top-0 z-30 bg-surface-container-lowest border-b border-outline-variant">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
        >
          <span className="w-9 h-9 rounded bg-primary text-on-primary inline-flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              menu_book
            </span>
          </span>
          <span className="font-headline text-title-lg text-on-surface">خِبرة</span>
        </Link>

        <nav
          aria-label="التنقل الرئيسي"
          className="flex items-center gap-1 bg-surface-container-low p-1 rounded border border-outline-variant"
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? 'px-4 py-1.5 rounded-sm bg-surface-container-lowest text-primary font-label text-label-lg border border-outline-variant'
                : 'px-4 py-1.5 rounded-sm text-on-surface-variant hover:text-on-surface font-label text-label-lg transition-colors'
            }
          >
            التجارب
          </NavLink>
          <NavLink
            to="/courses"
            className={({ isActive }) =>
              isActive
                ? 'px-4 py-1.5 rounded-sm bg-surface-container-lowest text-primary font-label text-label-lg border border-outline-variant'
                : 'px-4 py-1.5 rounded-sm text-on-surface-variant hover:text-on-surface font-label text-label-lg transition-colors'
            }
          >
            الكورسات المجانية
          </NavLink>
        </nav>

        <Link
          to="/share"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-primary text-on-primary font-label text-label-lg transition-colors hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            edit_square
          </span>
          <span>إضافة تجربة</span>
        </Link>
      </div>
    </header>
  );
}
