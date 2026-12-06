import { useEffect, useState } from 'react';
import { Link2, ThumbsUp } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { useExperiences } from '../../hooks/useExperiences.js';
import { CURATED_COURSES } from '../../serveses/coursesData.js';
import { deleteExperience, isExperienceOwner } from '../../serveses/experienceService.js';

const CATEGORY_OPTIONS = [
  { id: 'all', label: 'الكل' },
  { id: 'job', label: 'تجربة شغل' },
  { id: 'internship', label: 'إنترنشيب' },
  { id: 'courses', label: 'كورسات ومسارات' },
  { id: 'resources', label: 'مواقع ويوتيوب' },
];

const CATEGORY_LABELS = {
  job: 'تجربة شغل',
  internship: 'إنترنشيب',
  courses: 'كورسات ومسارات',
  resources: 'مواقع ويوتيوب',
};

export function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  async function handleDeleteExperience(id) {
    setDeleting(true);
    setDeleteError('');
    try {
      await deleteExperience(id);
      setSelectedExperience(null);
      setConfirmDelete(false);
      window.location.reload();
    } catch (err) {
      setDeleteError(err.message || 'تعذر حذف التجربة');
      setDeleting(false);
    }
  }

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'all';
    setCategory(paramCat);
  }, [searchParams]);

  const handleSelectCategory = (catId) => {
    setCategory(catId);
    setFilterOpen(false);
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catId });
    }
  };

  const { experiences, stats, loading, error } = useExperiences({ category, search });

  return (
    <main className="flex-1 max-w-[1200px] w-full mx-auto px-6 py-10 flex flex-col gap-10">
      {/* Editorial Hero Section */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 flex flex-col gap-4">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            تجارب حقيقية في الشغل، الإنترنشيب، الكورسات وأفضل المصادر
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
            اقرأ قصص ناس مرت بنفس الطريق، واعرف جابوا شغلهم ازاي وإيه قنوات اليوتيوب والمواقع
            اللي فرقت معاهم — وشارك تجربتك عشان تفيد غيرك.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              to="/share"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg transition-colors hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                edit_square
              </span>
              <span>اكتب تجربتك الآن</span>
            </Link>
            <Link
              to="/courses"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-label text-label-lg transition-colors hover:bg-surface-container-low hover:border-outline"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                school
              </span>
              <span>تصفح {CURATED_COURSES.length} مصدر مجاني</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-4 grid grid-cols-1 gap-3 border-t lg:border-t-0 lg:border-r border-outline-variant pt-6 lg:pt-0 lg:pr-8">
          <div className="p-4 rounded bg-surface-container-low border border-outline-variant flex items-center justify-between">
            <span className="font-body text-body-md text-on-surface-variant">تجارب منشورة</span>
            <span className="font-headline text-headline-md text-primary tabular-nums">
              {stats?.totalExperiences ?? experiences.length}
            </span>
          </div>
          <div className="p-4 rounded bg-surface-container-low border border-outline-variant flex items-center justify-between">
            <span className="font-body text-body-md text-on-surface-variant">منصات ومبادرات مجانية</span>
            <span className="font-headline text-headline-md text-secondary tabular-nums">
              {CURATED_COURSES.length}
            </span>
          </div>
          <div className="p-4 rounded bg-surface-container-low border border-outline-variant flex items-center justify-between">
            <span className="font-body text-body-md text-on-surface-variant">تخصصات ومسارات</span>
            <span className="font-headline text-headline-md text-on-surface tabular-nums">4</span>
          </div>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative">
          <button
            type="button"
            onClick={() => setFilterOpen((prev) => !prev)}
            aria-expanded={filterOpen}
            aria-haspopup="listbox"
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-label text-label-lg hover:border-outline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
              filter_list
            </span>
            <span>
              تصفية: {CATEGORY_OPTIONS.find((o) => o.id === category)?.label || 'الكل'}
            </span>
          </button>

          {filterOpen && (
            <div
              role="listbox"
              aria-label="تصفية حسب نوع التجربة"
              className="absolute right-0 mt-2 w-56 z-20 bg-surface-container-lowest border border-outline-variant rounded-md shadow-lg p-1.5 flex flex-col gap-1"
            >
              {CATEGORY_OPTIONS.map((opt) => {
                const isSelected = category === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelectCategory(opt.id)}
                    className={
                      isSelected
                        ? 'w-full text-right px-3 py-2 rounded bg-primary text-on-primary font-label text-label-md'
                        : 'w-full text-right px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface font-label text-label-md transition-colors'
                    }
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <label className="w-full md:w-80">
          <span className="sr-only">بحث في التجارب</span>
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
              placeholder="ابحث عن كورس، مجال، أو تجربة..."
              className="w-full pr-10 pl-4 py-2 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>
        </label>
      </section>

      {/* Experiences Magazine Grid */}
      <section aria-label="قائمة التجارب" className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-headline-md text-on-surface">أحدث التجارب</h2>
          <span className="font-label text-label-md text-on-surface-variant tabular-nums">
            عرض {experiences.length} تجارب
          </span>
        </div>

        {loading ? (
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-10 text-center font-body text-body-md text-on-surface-variant">
            جاري تحميل التجارب...
          </div>
        ) : error ? (
          <div className="bg-error-container text-on-error-container border border-outline-variant rounded-md p-6 text-center font-body text-body-md">
            {error}
          </div>
        ) : experiences.length === 0 ? (
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-10 text-center flex flex-col items-center gap-3">
            <span className="material-symbols-outlined text-[32px] text-on-surface-variant" aria-hidden="true">
              search_off
            </span>
            <p className="font-headline text-title-lg text-on-surface">لا توجد تجارب مطابقة لبحثك</p>
            <p className="font-body text-body-md text-on-surface-variant">
              جرّب كلمات بحث أخرى أو اختر &quot;الكل&quot; لعرض جميع التجارب.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {experiences.map((item) => (
              <article
                key={item.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col justify-between gap-4 h-full transition-colors hover:border-outline"
              >
                <div className="flex flex-col gap-3">
                  <header className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md">
                      {CATEGORY_LABELS[item.category] || item.category}
                    </span>
                    <span className="font-label text-label-md text-on-surface-variant">
                      {item.authorName}
                    </span>
                  </header>
                  <h3 className="font-headline text-title-lg text-on-surface text-balance">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {item.summary}
                  </p>
                  {item.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full bg-surface-container border border-outline-variant font-label text-label-md text-on-surface-variant"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <footer className="pt-4 border-t border-outline-variant flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 font-label text-label-md text-on-surface-variant">
                    <span>{item.authorRole}</span>
                    <span title="عدد الإعجابات" className="inline-flex items-center gap-1">
                      <ThumbsUp size={14} aria-hidden="true" />
                      {item.helpfulCount || 0}
                    </span>
                    <span title="عدد المصادر والروابط" className="inline-flex items-center gap-1">
                      <Link2 size={14} aria-hidden="true" />
                      {item.resources?.length || 0}
                    </span>
                  </div>
                  <Link
                    to={`/experiences/${item.id}`}
                    className="inline-flex items-center gap-1 font-label text-label-lg text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                  >
                    <span>اقرأ التفاصيل</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_back
                    </span>
                  </Link>
                </footer>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Experience Detail Modal */}
      {selectedExperience && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/50 p-4 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedExperience(null);
          }}
        >
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 md:p-8 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-4">
              <div className="flex flex-col gap-2">
                <span className="inline-flex self-start px-3 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md">
                  {CATEGORY_LABELS[selectedExperience.category] || selectedExperience.category}
                </span>
                <h3 id="modal-title" className="font-headline text-headline-md text-on-surface">
                  {selectedExperience.title}
                </h3>
                <p className="font-label text-label-md text-on-surface-variant">
                  {selectedExperience.authorName} • {selectedExperience.authorRole}
                </p>
              </div>
              <button
                type="button"
                aria-label="إغلاق"
                onClick={() => setSelectedExperience(null)}
                className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface-container-low border border-outline-variant text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <h4 className="font-headline text-title-md text-on-surface mb-1">
                  تفاصيل التجربة والخطوات
                </h4>
                <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                  {selectedExperience.story}
                </p>
              </div>

              {selectedExperience.howIGotIt && (
                <div>
                  <h4 className="font-headline text-title-md text-on-surface mb-1">
                    ازاي جبت الفرصة؟
                  </h4>
                  <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                    {selectedExperience.howIGotIt}
                  </p>
                </div>
              )}

              {(selectedExperience.coursesTaken?.length > 0 ||
                selectedExperience.resources?.length > 0) && (
                <div>
                  <h4 className="font-headline text-title-md text-on-surface mb-2">
                    كورسات ومصادر ساعدتني
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedExperience.coursesTaken?.map((course) => (
                      <span
                        key={course}
                        className="px-3 py-1 rounded-full bg-surface-container border border-outline-variant font-label text-label-md text-on-surface"
                      >
                        {course}
                      </span>
                    ))}
                    {selectedExperience.resources?.map((res, idx) => (
                      <a
                        key={`${res.title}-${idx}`}
                        href={res.url || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md hover:underline"
                      >
                        {res.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {isExperienceOwner(selectedExperience.id) && (
              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-outline-variant pt-4">
                {deleteError && (
                  <p className="text-sm text-red-600 w-full text-right">{deleteError}</p>
                )}
                <Link
                  to={`/share?edit=${selectedExperience.id}`}
                  className="px-4 py-2 rounded border border-outline-variant bg-surface-container-low text-on-surface font-label text-label-md hover:bg-surface-container"
                >
                  تعديل التجربة
                </Link>
                {!confirmDelete ? (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="px-4 py-2 rounded border border-red-200 text-red-600 font-label text-label-md hover:bg-red-50"
                  >
                    حذف التجربة
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => handleDeleteExperience(selectedExperience.id)}
                      disabled={deleting}
                      className="px-4 py-2 rounded bg-red-600 text-white font-label text-label-md hover:bg-red-700 disabled:opacity-60"
                    >
                      {deleting ? 'جاري الحذف...' : 'تأكيد الحذف'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      disabled={deleting}
                      className="px-4 py-2 rounded border border-outline-variant text-on-surface-variant font-label text-label-md hover:bg-surface-container"
                    >
                      إلغاء
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
