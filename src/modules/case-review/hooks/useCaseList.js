import { useMemo, useState } from 'react';
import { CASES } from '../data/cases';

export function useCaseReview() {
  const [degree, setDegree] = useState('all');
  const [region, setRegion] = useState('all');
  const [outcome, setOutcome] = useState('all');
  const [keyword, setKeyword] = useState('');

  const filtered = useMemo(() => {
    const k = keyword.trim().toLowerCase();
    return CASES.filter((c) => {
      if (degree !== 'all' && c.degree !== degree) return false;
      if (region !== 'all' && c.region !== region) return false;
      if (outcome !== 'all' && c.outcome !== outcome) return false;
      if (k) {
        const blob = [c.school, c.program, c.cycle, c.takeaway, ...c.highlights].join(' ').toLowerCase();
        if (!blob.includes(k)) return false;
      }
      return true;
    });
  }, [degree, region, outcome, keyword]);

  return {
    degree,
    setDegree,
    region,
    setRegion,
    outcome,
    setOutcome,
    keyword,
    setKeyword,
    filtered,
    total: CASES.length,
  };
}
