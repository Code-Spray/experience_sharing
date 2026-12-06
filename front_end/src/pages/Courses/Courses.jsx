import { useMemo, useState } from 'react';
import { COURSE_CATEGORIES, CURATED_COURSES } from '../../serveses/coursesData.js';

export function Courses() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [search, setSearch] = useState('');

  const categoryLabelMap = useMemo(() => {
    const map = {};
    for (const cat of COURSE_CATEGORIES) {
      map[cat.id] = cat.label;
    }
    return map;
  }, []);

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CURATED_COURSES.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (categoryLabelMap[item.category] || '').toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, search, categoryLabelMap]);

  return (
    <main className="flex-1 max-w-[1200px] w-full mx-auto px-6 py-10 flex flex-col gap-8">
      {/* Page Intro Header */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-8 flex flex-col gap-4">
        <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container">
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            account_balance
          </span>
          <span className="font-label text-label-md">
            وحدة دعم الخريجين بكلية الآداب جامعة القاهرة
          </span>
        </div>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
          كورسات ومصادر مجانية لسوق العمل
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
          مجموعة منتقاة من أهم منصات الكورسات المجانية، ومبادرات التدريب في مصر، وبوابات الوظائف
          والمنح الرسمية لمختلف التخصصات.
        </p>
      </section>

      {/* Filter Chips & Search */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <label className="w-full md:w-96">
            <span className="sr-only">ابحث في المصادر</span>
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined text-[20px] text-on-surface-variant absolute right-3.5 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ابحث باسم المنصة، المبادرة، أو الوزارة..."
                className="w-full pr-10 pl-4 py-2 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </div>
          </label>
          <span className="font-label text-label-md text-on-surface-variant tabular-nums">
            عرض {filteredCourses.length} من أصل {CURATED_COURSES.length} مصدر
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="تصنيف المصادر">
          {COURSE_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(cat.id)}
                className={
                  isSelected
                    ? 'inline-flex items-center px-4 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-lg transition-colors'
                    : 'inline-flex items-center px-4 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface-variant font-label text-label-lg transition-colors hover:border-outline hover:text-on-surface'
                }
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Courses & Resources Grid */}
      <section aria-label="قائمة الكورسات والمصادر">
        {filteredCourses.length === 0 ? (
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-10 text-center font-body text-body-md text-on-surface-variant">
            لا توجد نتائج مطابقة لبحثك. جرّب كلمة بحث أخرى أو اختر تصنيفًا مختلفًا.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredCourses.map((course) => (
              <article
                key={course.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col justify-between gap-4 h-full transition-colors hover:border-outline"
              >
                <div className="flex flex-col gap-3">
                  <header>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md">
                      {categoryLabelMap[course.category]}
                    </span>
                  </header>
                  <h2 className="font-headline text-title-md text-on-surface text-balance">
                    {course.title}
                  </h2>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {course.description}
                  </p>
                </div>
                <footer className="pt-4 border-t border-outline-variant flex items-center justify-end">
                  <a
                    href={course.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                  >
                    <span>زيارة الموقع</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      open_in_new
                    </span>
                  </a>
                </footer>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
