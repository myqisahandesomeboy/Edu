import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import SchoolMatch from './modules/school-match/SchoolMatchPage';
import EssayOptimize from './modules/essay-optimize/EssayOptimizePage';
import Timeline from './modules/timeline/TimelinePage';
import CaseReview from './modules/case-review/CaseReviewPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="school-match" element={<SchoolMatch />} />
        <Route path="essay-optimize" element={<EssayOptimize />} />
        <Route path="timeline" element={<Timeline />} />
        <Route path="case-review" element={<CaseReview />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
