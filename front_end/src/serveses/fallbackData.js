const STORAGE_KEY = 'khibra_experiences_v1';

const SEED_EXPERIENCES = [];

function readLocalExperiences() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  return [...SEED_EXPERIENCES];
}

function writeLocalExperiences(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage errors
  }
}

export const localExperienceFallback = {
  list({ category, search, author } = {}) {
    const query = (search || '').trim().toLowerCase();
    const authorQ = (author || '').trim().toLowerCase();
    return readLocalExperiences()
      .filter((item) => (!category || category === 'all' ? true : item.category === category))
      .filter((item) => (!authorQ ? true : item.authorName.toLowerCase().includes(authorQ)))
      .filter((item) => {
        if (!query) return true;
        return [item.title, item.summary, item.story, item.authorName, ...(item.tags || [])]
          .some((f) => String(f || '').toLowerCase().includes(query));
      });
  },
  stats() {
    const all = readLocalExperiences();
    return {
      totalExperiences: all.length,
      totalHelpful: all.reduce((sum, item) => sum + (item.helpfulCount || 0), 0),
    };
  },
  getById(id) {
    return readLocalExperiences().find((item) => item.id === id) || null;
  },
  create(payload) {
    const all = readLocalExperiences();
    const story = String(payload.story || '').trim();
    const created = {
      ...payload,
      id: `exp-${Date.now().toString(36)}`,
      authorRole: payload.authorRole?.trim() || 'عضو في المجتمع',
      summary: payload.summary?.trim() || `${story.slice(0, 140)}...`,
      helpfulCount: 0,
      createdAt: new Date().toISOString(),
    };
    writeLocalExperiences([created, ...all]);
    return created;
  },
  markHelpful(id) {
    const all = readLocalExperiences();
    const updated = all.map((item) =>
      item.id === id ? { ...item, helpfulCount: (item.helpfulCount || 0) + 1 } : item,
    );
    writeLocalExperiences(updated);
    return updated.find((item) => item.id === id) || null;
  },
};
