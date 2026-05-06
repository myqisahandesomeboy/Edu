import MilestoneList from './components/MilestoneList';
import GanttPreview from './components/GanttPreview';
import { useTimeline } from './hooks/useTimeline';

export default function TimelinePage() {
  const { items, addMilestone, updateMilestone, removeMilestone, resetToDefault } = useTimeline();

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900">时间线规划</h2>
      <p className="text-slate-600 mt-2 mb-6">
        里程碑支持增删改，并自动保存在本机。右侧按日期比例展示简易时间轴（非专业甘特引擎，仅作进度可视化）。
      </p>
      <div className="grid gap-6 lg:grid-cols-2">
        <MilestoneList
          items={items}
          onAdd={addMilestone}
          onUpdate={updateMilestone}
          onRemove={removeMilestone}
          onReset={resetToDefault}
        />
        <GanttPreview items={items} />
      </div>
    </div>
  );
}
