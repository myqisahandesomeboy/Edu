import { PROGRAMS } from '../data/programs';

function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n));
}

/** GPA 4.0 制 → 竞争力分量 0–100 */
function scoreGpa(gpa) {
  const g = Number(gpa);
  if (Number.isNaN(g)) return 55;
  return clamp((g / 4.0) * 100, 35, 98);
}

/** GMAT 粗略映射 */
function scoreGmat(gmat) {
  const x = Number(gmat);
  if (Number.isNaN(x)) return 50;
  return clamp(35 + ((x - 600) / (780 - 600)) * 55, 35, 98);
}

/** GRE Verbal+Quant 总分粗略映射 */
function scoreGreTotal(total) {
  const x = Number(total);
  if (Number.isNaN(x)) return 50;
  return clamp(35 + ((x - 300) / (340 - 300)) * 55, 35, 98);
}

function scoreWorkMonths(months, degree) {
  const m = Number(months);
  const n = Number.isNaN(m) ? 0 : m;
  const base = clamp(40 + n / 6, 35, 95);
  if (degree === 'mba') return clamp(base + 8, 35, 98);
  return clamp(base * 0.85 + 15, 35, 92);
}

function scoreInternships(count) {
  const c = Number(count);
  const n = Number.isNaN(c) ? 0 : c;
  return clamp(45 + n * 8, 40, 95);
}

/**
 * @param {object} profile
 * @returns {number} 综合竞争力 0–100
 */
export function computeCompetitiveness(profile) {
  const gpaScore = scoreGpa(profile.gpa);
  let testScore = 52;
  if (profile.testType === 'gmat' && profile.testScore !== '') {
    testScore = scoreGmat(profile.testScore);
  } else if (profile.testType === 'gre' && profile.testScore !== '') {
    testScore = scoreGreTotal(profile.testScore);
  }
  const workScore = scoreWorkMonths(profile.workMonths, profile.degreeType);
  const internScore = scoreInternships(profile.internships);

  const wGpa = profile.degreeType === 'mba' ? 0.22 : 0.32;
  const wTest = profile.degreeType === 'mba' ? 0.2 : 0.34;
  const wWork = profile.degreeType === 'mba' ? 0.35 : 0.14;
  const wIntern = profile.degreeType === 'mba' ? 0.13 : 0.14;

  const raw =
    gpaScore * wGpa +
    testScore * wTest +
    workScore * wWork +
    internScore * wIntern;
  return Math.round(clamp(raw, 25, 99));
}

function regionOk(programRegion, pref) {
  if (!pref || pref === 'all') return true;
  return programRegion === pref;
}

function degreeOk(program, degreeType) {
  if (!degreeType || degreeType === 'all') return true;
  return program.degree === degreeType;
}

function trackOk(program, track) {
  if (!track) return true;
  return program.tracks.includes(track);
}

/**
 * @param {ReturnType<typeof computeCompetitiveness>} competitiveness
 * @param {number} selectivity
 */
function tierForGap(gap) {
  if (gap < -8) return 'reach';
  if (gap <= 12) return 'match';
  return 'safety';
}

const TIER_LABEL = {
  reach: '冲刺',
  match: '匹配',
  safety: '保底',
};

/**
 * @param {object} profile
 * @param {typeof PROGRAMS} [pool]
 */
export function runMatchEngine(profile, pool = PROGRAMS) {
  const competitiveness = computeCompetitiveness(profile);
  const rows = pool
    .filter((p) => regionOk(p.region, profile.region))
    .filter((p) => degreeOk(p, profile.degreeType))
    .filter((p) => trackOk(p, profile.track))
    .map((p) => {
      const gap = competitiveness - p.selectivity;
      const tierKey = tierForGap(gap);
      return {
        ...p,
        gap,
        competitiveness,
        tierKey,
        tierLabel: TIER_LABEL[tierKey],
      };
    })
    .sort((a, b) => b.gap - a.gap);

  const reach = rows.filter((r) => r.tierKey === 'reach');
  const match = rows.filter((r) => r.tierKey === 'match');
  const safety = rows.filter((r) => r.tierKey === 'safety');

  return {
    competitiveness,
    tiers: [
      { key: 'reach', label: TIER_LABEL.reach, items: reach },
      { key: 'match', label: TIER_LABEL.match, items: match },
      { key: 'safety', label: TIER_LABEL.safety, items: safety },
    ],
    allRanked: rows,
  };
}
