import { useMemo, useState } from 'react';
import { ExternalLink, GraduationCap, Search } from 'lucide-react';
import { COURSE_CATEGORIES, CURATED_COURSES } from '../../serveses/coursesData.js';
import './Courses.css';

export function Courses() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [search, setSearch] = useState('');

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CURATED_COURSES.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, search]);

  const categoryLabelMap = useMemo(() => {
    const map = {};
    for (const cat of COURSE_CATEGORIES) {
      map[cat.id] = cat.label;
    }
    return map;
  }, []);

  return (
    <div className="page-container courses-page">
      <section className="courses-hero">
        <div className="courses-hero-badge">
          <GraduationCap size={18} />
          <span>وحدة دعم الخريجين بكلية الآداب جامعة القاهرة</span>
        </div>
        <h1>كورسات ومصادر مجانية لسوق العمل</h1>
        <p>
          مجموعة منتقاة من أهم منصات الكورسات المجانية، ومبادرات التدريب في مصر، وبوابات
          الوظائف والمنح الرسمية لمختلف التخصصات.
        </p>
      </section>

      <section className="courses-controls">
        <div className="courses-search-box">
          <Search size={18} className="courses-search-icon" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث باسم المنصة أو التخصص أو الوصف..."
            aria-label="ابحث في الكورسات والمصادر"
          />
        </div>

        <div className="courses-categories" role="tablist" aria-label="تصنيفات الكورسات">
          {COURSE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              className={`course-cat-btn ${selectedCategory === cat.id ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      <p className="courses-count">
        عرض <strong>{filteredCourses.length}</strong> من أصل {CURATED_COURSES.length} مصدر
      </p>

      {filteredCourses.length === 0 ? (
        <div className="courses-empty">
          لا توجد نتائج مطابقة لبحثك. جرّب كلمة بحث أخرى أو اختر تصنيفًا مختلفًا.
        </div>
      ) : (
        <div className="courses-grid">
          {filteredCourses.map((course) => (
            <article key={course.id} className="course-card">
              <div className="course-card-top">
                <span className="course-cat-tag">{categoryLabelMap[course.category]}</span>
                <h2 className="course-title">{course.title}</h2>
              </div>
              <p className="course-description">{course.description}</p>
              <a
                href={course.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary course-link-btn"
              >
                <span>زيارة الموقع</span>
                <ExternalLink size={16} />
              </a>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
