import { supabase } from '../lib/supabaseClient.js';

const OWNED_EXPERIENCES_KEY = 'khibra_owned_experiences_v1';

export function getOwnedExperienceIds() {
  try {
    const raw = localStorage.getItem(OWNED_EXPERIENCES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function isExperienceOwner(id) {
  if (!id) return false;
  return getOwnedExperienceIds().some((item) => String(item) === String(id));
}

function addOwnedExperienceId(id) {
  if (!id) return;
  try {
    const ids = getOwnedExperienceIds();
    if (!ids.includes(id)) {
      localStorage.setItem(OWNED_EXPERIENCES_KEY, JSON.stringify([...ids, id]));
    }
  } catch {
    // ignore storage errors
  }
}

function removeOwnedExperienceId(id) {
  if (!id) return;
  try {
    const ids = getOwnedExperienceIds().filter((item) => item !== id);
    localStorage.setItem(OWNED_EXPERIENCES_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage errors
  }
}

function mapRowToExperience(row) {
  if (!row) return null;
  return {
    id: row.id,
    title: row.title,
    authorName: row.author_name,
    authorRole: row.author_role,
    category: row.category,
    summary: row.summary,
    story: row.story,
    howIGotIt: row.how_i_got_it,
    coursesTaken: row.courses_taken || [],
    resources: row.resources || [],
    tags: row.tags || [],
    helpfulCount: row.helpful_count ?? 0,
    createdAt: row.created_at,
  };
}

export async function fetchExperiences(filters = {}) {
  let query = supabase
    .from('experiences')
    .select('*')
    .order('created_at', { ascending: false });

  if (filters.category && filters.category !== 'all') {
    query = query.eq('category', filters.category);
  }

  if (filters.author && filters.author.trim()) {
    query = query.ilike('author_name', `%${filters.author.trim()}%`);
  }

  const { data, error } = await query;
  if (error) {
    throw new Error(error.message || 'حدث خطأ أثناء تحميل التجارب');
  }

  let items = (data || []).map(mapRowToExperience);

  const search = (filters.search || '').trim().toLowerCase();
  if (search) {
    items = items.filter((item) =>
      [item.title, item.summary, item.story, item.authorName, ...(item.tags || [])]
        .some((field) => String(field || '').toLowerCase().includes(search)),
    );
  }

  return items;
}

export async function fetchExperienceStats() {
  const { data, error } = await supabase
    .from('experiences')
    .select('helpful_count');

  if (error) {
    throw new Error(error.message || 'حدث خطأ أثناء تحميل الإحصائيات');
  }

  const rows = data || [];
  return {
    totalExperiences: rows.length,
    totalHelpful: rows.reduce((sum, row) => sum + (row.helpful_count || 0), 0),
  };
}

export async function fetchExperienceById(id) {
  const { data, error } = await supabase
    .from('experiences')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) {
    throw new Error('التجربة غير موجودة');
  }

  return mapRowToExperience(data);
}

export async function createExperience(payload) {
  const row = {
    title: payload.title,
    author_name: payload.authorName,
    author_role: payload.authorRole?.trim() || 'عضو في المجتمع',
    category: payload.category,
    summary: payload.summary,
    story: payload.story,
    how_i_got_it: payload.howIGotIt || '',
    courses_taken: payload.coursesTaken || [],
    resources: payload.resources || [],
    tags: payload.tags || [],
  };

  const { data, error } = await supabase
    .from('experiences')
    .insert(row)
    .select()
    .single();

  if (error) {
    throw new Error(error.message || 'حدث خطأ أثناء نشر التجربة');
  }

  addOwnedExperienceId(data.id);
  return mapRowToExperience(data);
}

export async function updateExperience(id, payload) {
  const row = {
    title: payload.title,
    author_name: payload.authorName,
    author_role: payload.authorRole?.trim() || 'عضو في المجتمع',
    category: payload.category,
    summary: payload.summary,
    story: payload.story,
    how_i_got_it: payload.howIGotIt || '',
    courses_taken: payload.coursesTaken || [],
    resources: payload.resources || [],
    tags: payload.tags || [],
  };

  const { data, error } = await supabase
    .from('experiences')
    .update(row)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message || 'حدث خطأ أثناء تعديل التجربة');
  }

  return mapRowToExperience(data);
}

export async function deleteExperience(id) {
  const { error } = await supabase
    .from('experiences')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(error.message || 'حدث خطأ أثناء حذف التجربة');
  }

  removeOwnedExperienceId(id);
}

export async function markExperienceHelpful(id, delta = 1) {
  const { data: current, error: fetchError } = await supabase
    .from('experiences')
    .select('helpful_count')
    .eq('id', id)
    .single();

  if (fetchError || !current) {
    throw new Error('التجربة غير موجودة');
  }

  const nextCount = Math.max(0, (current.helpful_count || 0) + delta);

  const { data, error } = await supabase
    .from('experiences')
    .update({ helpful_count: nextCount })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message || 'حدث خطأ أثناء تحديث التقييم');
  }

  return mapRowToExperience(data);
}
