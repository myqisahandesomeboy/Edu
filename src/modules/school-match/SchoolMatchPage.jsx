import ProfileForm from './components/ProfileForm';
import MatchResults from './components/MatchResults';
import { useSchoolMatch } from './hooks/useSchoolMatch';

export default function SchoolMatchPage() {
  const {
    profile,
    updateProfile,
    resetProfile,
    result,
    loading,
    error,
    runMatch,
  } = useSchoolMatch();

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">选校匹配</h2>
      <p className="text-slate-600 mt-2 mb-6">
        录入 GPA、标化与经历后，系统按规则库计算竞争力并与项目选拔强度对比，划分冲刺 / 匹配 /
        保底（演示数据，仅供参考）。
      </p>
      <div className="grid gap-6 lg:grid-cols-2">
        <ProfileForm
          profile={profile}
          onChange={updateProfile}
          onSubmit={runMatch}
          onReset={resetProfile}
          loading={loading}
        />
        <MatchResults
          profile={profile}
          result={result}
          loading={loading}
          error={error}
          competitiveness={result?.competitiveness}
        />
      </div>
    </div>
  );
}
