import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { createExperience, fetchExperienceById, updateExperience } from '../../serveses/experienceService.js';

const EXPERIENCE_TYPES = [
  { id: 'job', label: 'تجربة شغل' },
  { id: 'internship', label: 'إنترنشيب' },
  { id: 'courses', label: 'كورسات ومسارات' },
  { id: 'resources', label: 'مواقع ويوتيوب' },
];

export function ShareExperience() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');
  const [title, setTitle] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [authorRole, setAuthorRole] = useState('');
  const [category, setCategory] = useState('internship');
  const [summary, setSummary] = useState('');
  const [story, setStory] = useState('');
  const [howIGotIt, setHowIGotIt] = useState('');

  const [courseInput, setCourseInput] = useState('');
  const [coursesTaken, setCoursesTaken] = useState([]);

  const [linkName, setLinkName] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkType, setLinkType] = useState('يوتيوب');
  const [resources, setResources] = useState([]);

  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState([]);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!editId) return;
    let active = true;
    fetchExperienceById(editId)
      .then((exp) => {
        if (!active || !exp) return;
        setTitle(exp.title || '');
        setAuthorName(exp.authorName || '');
        setAuthorRole(exp.authorRole || '');
        setCategory(exp.category || 'internship');
        setSummary(exp.summary || '');
        setStory(exp.story || '');
        setHowIGotIt(exp.howIGotIt || '');
        setCoursesTaken(exp.coursesTaken || []);
        setResources(exp.resources || []);
        setTags(exp.tags || []);
      })
      .catch((err) => {
        if (active) setError(err.message || 'تعذر تحميل التجربة للتعديل');
      });
    return () => {
      active = false;
    };
  }, [editId]);

  const handleAddCourse = () => {
    const val = courseInput.trim();
    if (!val || coursesTaken.includes(val)) return;
    setCoursesTaken((prev) => [...prev, val]);
    setCourseInput('');
  };

  const handleAddTag = () => {
    const val = tagInput.trim();
    if (!val || tags.includes(val)) return;
    setTags((prev) => [...prev, val]);
    setTagInput('');
  };

  const handleAddLink = () => {
    const name = linkName.trim() || linkUrl.trim();
    if (!name) return;
    setResources((prev) => [...prev, { title: name, url: linkUrl.trim(), type: linkType }]);
    setLinkName('');
    setLinkUrl('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const pendingCourse = courseInput.trim();
      const finalCourses =
        pendingCourse && !coursesTaken.includes(pendingCourse)
          ? [...coursesTaken, pendingCourse]
          : coursesTaken;

      const pendingTag = tagInput.trim();
      const finalTags =
        pendingTag && !tags.includes(pendingTag) ? [...tags, pendingTag] : tags;

      const pendingLinkName = linkName.trim() || linkUrl.trim();
      const finalResources = pendingLinkName
        ? [...resources, { title: pendingLinkName, url: linkUrl.trim(), type: linkType }]
        : resources;

      const payload = {
        title: title.trim(),
        authorName: authorName.trim(),
        authorRole: authorRole.trim() || 'عضو في المجتمع',
        category,
        summary: summary.trim() || story.trim().slice(0, 140),
        story: story.trim(),
        howIGotIt: howIGotIt.trim(),
        coursesTaken: finalCourses,
        resources: finalResources,
        tags: finalTags,
      };
      if (editId) {
        await updateExperience(editId, payload);
        setSuccess(true);
        setTimeout(() => navigate(`/experiences/${editId}`), 1000);
      } else {
        await createExperience(payload);
        setSuccess(true);
        setTimeout(() => navigate('/'), 1200);
      }
    } catch (err) {
      setError(err.message || 'حدث خطأ أثناء حفظ التجربة');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-10 flex flex-col gap-8">
      {/* Page Header */}
      <section className="flex flex-col gap-2">
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
          {editId ? 'تعديل التجربة' : 'شارك تجربتك الشخصية'}
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant">
          احكي للناس اشتغلت ازاي، خدت إنترنشيب ازاي، وإيه الكورسات والمواقع اللي فادتك.
        </p>
      </section>

      {/* Share Form Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 md:p-8 flex flex-col gap-6"
      >
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-lg text-on-surface">عنوان التجربة *</span>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="مثال: ازاي جبت أول إنترنشيب في تطوير الويب"
            className="w-full px-3.5 py-2.5 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </label>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-on-surface">اسمك *</span>
            <input
              type="text"
              required
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="مثال: أحمد محمود"
              className="w-full px-3.5 py-2.5 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-on-surface">مجالك أو مسماك الوظيفي</span>
            <input
              type="text"
              value={authorRole}
              onChange={(e) => setAuthorRole(e.target.value)}
              placeholder="مثال: Frontend Developer / طالب آداب"
              className="w-full px-3.5 py-2.5 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </label>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label text-label-lg text-on-surface">نوع التجربة *</span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="اختر نوع التجربة">
            {EXPERIENCE_TYPES.map((t) => {
              const sel = category === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={sel}
                  onClick={() => setCategory(t.id)}
                  className={
                    sel
                      ? 'px-4 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-lg transition-colors'
                      : 'px-4 py-1.5 rounded-full bg-surface-container-low border border-outline-variant text-on-surface-variant font-label text-label-lg transition-colors hover:border-outline'
                  }
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-lg text-on-surface">ملخص سريع (اختياري)</span>
          <input
            type="text"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="سطرين بيلخصوا تجربتك في الكارت الرئيسي"
            className="w-full px-3.5 py-2.5 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-lg text-on-surface">
            تفاصيل التجربة والخطوات اللي مشيت عليها *
          </span>
          <textarea
            rows={4}
            required
            value={story}
            onChange={(e) => setStory(e.target.value)}
            placeholder="احكي بدأت ازاي، اتعلمت إيه، وإيه التحديات اللي قابلتك..."
            className="w-full px-3.5 py-2.5 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-lg text-on-surface">
            جبت الشغل أو الإنترنشيب ازاي؟
          </span>
          <textarea
            rows={3}
            value={howIGotIt}
            onChange={(e) => setHowIGotIt(e.target.value)}
            placeholder="قدمت فين؟ لينكدإن، معارف، بورتفوليو، أو نصيحة للإنترفيو..."
            className="w-full px-3.5 py-2.5 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </label>

        {/* Courses Taken */}
        <div className="flex flex-col gap-2 pt-2 border-t border-outline-variant">
          <label htmlFor="course-input" className="font-label text-label-lg text-on-surface">
            كورسات أخدتها في مجالك
          </label>
          <div className="flex gap-2">
            <input
              id="course-input"
              type="text"
              value={courseInput}
              onChange={(e) => setCourseInput(e.target.value)}
              placeholder="اكتب اسم الكورس واضغط إضافة"
              className="flex-1 px-3.5 py-2 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddCourse}
              className="inline-flex items-center gap-1 px-4 py-2 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-label text-label-lg hover:bg-surface-container-low hover:border-outline"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                add
              </span>
              <span>إضافة</span>
            </button>
          </div>
          {coursesTaken.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {coursesTaken.map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container border border-outline-variant text-on-surface font-label text-label-md"
                >
                  <span>{c}</span>
                  <button
                    type="button"
                    aria-label="إزالة"
                    onClick={() => setCoursesTaken((prev) => prev.filter((x) => x !== c))}
                    className="text-on-surface-variant hover:text-error inline-flex items-center"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      close
                    </span>
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Helpful Links */}
        <div className="flex flex-col gap-2">
          <span className="font-label text-label-lg text-on-surface">
            روابط ومصادر ساعدتك (يوتيوب، مواقع، كورسات)
          </span>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
            <input
              type="text"
              value={linkName}
              onChange={(e) => setLinkName(e.target.value)}
              placeholder="اسم المصدر (مثلاً: قناة الزيرو)"
              className="md:col-span-5 px-3.5 py-2 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
            <input
              type="url"
              dir="ltr"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              placeholder="https://..."
              className="md:col-span-4 px-3.5 py-2 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-mono text-mono-sm placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
            <select
              aria-label="نوع المصدر"
              value={linkType}
              onChange={(e) => setLinkType(e.target.value)}
              className="md:col-span-2 px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            >
              <option value="يوتيوب">يوتيوب</option>
              <option value="موقع / مقال">موقع / مقال</option>
              <option value="كورس">كورس</option>
            </select>
            <button
              type="button"
              onClick={handleAddLink}
              className="md:col-span-1 inline-flex items-center justify-center px-3 py-2 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-label text-label-lg hover:bg-surface-container-low hover:border-outline"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                add
              </span>
            </button>
          </div>
          {resources.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {resources.map((r, idx) => (
                <span
                  key={`${r.title}-${idx}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md"
                >
                  <span>
                    {r.title} ({r.type})
                  </span>
                  <button
                    type="button"
                    aria-label="إزالة"
                    onClick={() => setResources((prev) => prev.filter((_, i) => i !== idx))}
                    className="hover:text-error inline-flex items-center"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      close
                    </span>
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-col gap-2">
          <label htmlFor="tag-input" className="font-label text-label-lg text-on-surface">
            وسوم (Tags)
          </label>
          <div className="flex gap-2">
            <input
              id="tag-input"
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              placeholder="مثال: React, Python, إنترنشيب"
              className="flex-1 px-3.5 py-2 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddTag}
              className="inline-flex items-center gap-1 px-4 py-2 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-label text-label-lg hover:bg-surface-container-low hover:border-outline"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                add
              </span>
              <span>إضافة</span>
            </button>
          </div>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container border border-outline-variant text-on-surface font-label text-label-md"
                >
                  <span>{t}</span>
                  <button
                    type="button"
                    aria-label="إزالة"
                    onClick={() => setTags((prev) => prev.filter((x) => x !== t))}
                    className="text-on-surface-variant hover:text-error inline-flex items-center"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      close
                    </span>
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {error && (
          <div className="p-4 rounded bg-error-container text-on-error-container font-label text-label-lg">
            {error}
          </div>
        )}

        {success && (
          <div
            className="p-4 rounded bg-secondary-container text-on-secondary-container font-label text-label-lg flex items-center gap-2"
            role="status"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              check_circle
            </span>
            <span>تم حفظ ونشر تجربتك بنجاح! شكراً لمساهمتك في مساعدة غيرك.</span>
          </div>
        )}

        <div className="pt-6 border-t border-outline-variant flex items-center justify-end gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-label text-label-lg hover:bg-surface-container-low hover:border-outline"
          >
            إلغاء
          </Link>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg transition-colors hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              send
            </span>
            <span>{submitting ? 'جاري النشر...' : 'نشر التجربة'}</span>
          </button>
        </div>
      </form>
    </main>
  );
}
