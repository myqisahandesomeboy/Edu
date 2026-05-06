import { useState, useCallback, useEffect } from 'react';
import { loadJSON, saveJSON } from '../../../lib/storage';
import { runMatchEngine } from '../lib/matchEngine';

const STORAGE_KEY = 'bsap-school-profile';
const RESULT_KEY = 'bsap-school-result';

const defaultProfile = {
  degreeType: 'msc',
  track: '',
  region: 'all',
  gpa: '3.5',
  testType: 'gmat',
  testScore: '700',
  workMonths: '12',
  internships: '2',
};

function normalizeLoaded(raw) {
  if (!raw || typeof raw !== 'object') return { ...defaultProfile };
  return { ...defaultProfile, ...raw };
}

export function useSchoolMatch() {
  const [profile, setProfile] = useState(() => normalizeLoaded(loadJSON(STORAGE_KEY)));
  const [result, setResult] = useState(() => loadJSON(RESULT_KEY, null));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    saveJSON(STORAGE_KEY, profile);
  }, [profile]);

  const updateProfile = useCallback((patch) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  }, []);

  const runMatch = useCallback(async () => {
    setError(null);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 450));
    try {
      const next = runMatchEngine(profile);
      const payload = { ...next, profileSnapshot: JSON.stringify(profile) };
      setResult(payload);
      saveJSON(RESULT_KEY, payload);
    } catch (e) {
      setError(e instanceof Error ? e.message : '匹配失败');
    } finally {
      setLoading(false);
    }
  }, [profile]);

  const resetProfile = useCallback(() => {
    setProfile({ ...defaultProfile });
    setResult(null);
    saveJSON(RESULT_KEY, null);
  }, []);

  return {
    profile,
    updateProfile,
    resetProfile,
    result,
    loading,
    error,
    runMatch,
  };
}
