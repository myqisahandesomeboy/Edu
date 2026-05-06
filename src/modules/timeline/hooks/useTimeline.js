import { useState, useCallback, useEffect, useMemo } from 'react';
import { loadJSON, saveJSON } from '../../../lib/storage';
import { newId } from '../../../lib/newId';
import { DEFAULT_MILESTONES } from '../data/defaults';

const STORAGE_KEY = 'bsap-timeline';

function normalizeItems(raw) {
  if (!Array.isArray(raw) || raw.length === 0) return DEFAULT_MILESTONES.map((m) => ({ ...m }));
  return raw
    .filter((x) => x && x.date && x.label)
    .map((x) => ({
      id: x.id || newId(),
      date: String(x.date).slice(0, 10),
      label: String(x.label),
      category: x.category ? String(x.category) : '其他',
    }));
}

export function useTimeline() {
  const [items, setItems] = useState(() => normalizeItems(loadJSON(STORAGE_KEY)));

  useEffect(() => {
    saveJSON(STORAGE_KEY, items);
  }, [items]);

  const sorted = useMemo(
    () => [...items].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0)),
    [items]
  );

  const addMilestone = useCallback(({ date, label, category }) => {
    const d = (date || '').slice(0, 10);
    const lab = (label || '').trim();
    if (!d || !lab) return;
    setItems((prev) => [...prev, { id: newId(), date: d, label: lab, category: category || '其他' }]);
  }, []);

  const updateMilestone = useCallback((id, patch) => {
    setItems((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        const next = { ...m };
        if ('date' in patch && patch.date != null) next.date = String(patch.date).slice(0, 10);
        if ('label' in patch && patch.label != null) next.label = String(patch.label).trim();
        if ('category' in patch && patch.category != null) next.category = String(patch.category);
        return next;
      })
    );
  }, []);

  const removeMilestone = useCallback((id) => {
    setItems((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const resetToDefault = useCallback(() => {
    setItems(DEFAULT_MILESTONES.map((m) => ({ ...m })));
  }, []);

  return {
    items: sorted,
    rawCount: items.length,
    addMilestone,
    updateMilestone,
    removeMilestone,
    resetToDefault,
  };
}
