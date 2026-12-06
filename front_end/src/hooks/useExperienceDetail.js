import { useCallback, useEffect, useState } from 'react';
import {
  fetchExperienceById,
  markExperienceHelpful,
} from '../serveses/experienceService.js';

const VOTED_STORAGE_KEY = 'khibra_voted_experiences_v1';

function getVotedIds() {
  try {
    const raw = localStorage.getItem(VOTED_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setVotedId(id, voted) {
  try {
    const ids = getVotedIds().filter((item) => String(item) !== String(id));
    if (voted) ids.push(id);
    localStorage.setItem(VOTED_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage errors
  }
}

/**
 * Fetches a single experience and exposes a handler to toggle its helpful count.
 */
export function useExperienceDetail(id) {
  const [experience, setExperience] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [hasVoted, setHasVoted] = useState(() =>
    getVotedIds().some((item) => String(item) === String(id)),
  );

  const loadExperience = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchExperienceById(id);
      setExperience(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadExperience();
  }, [loadExperience]);

  const handleHelpful = useCallback(async () => {
    if (!experience) return;
    const nextVoted = !hasVoted;
    try {
      const updated = await markExperienceHelpful(experience.id, nextVoted ? 1 : -1);
      setExperience(updated);
      setHasVoted(nextVoted);
      setVotedId(experience.id, nextVoted);
    } catch (err) {
      setError(err.message);
    }
  }, [experience, hasVoted]);

  return { experience, loading, error, hasVoted, handleHelpful };
}
