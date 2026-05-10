export default function PortalDashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-textMain">Welcome back, Student!</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-textSub font-medium mb-2">Overall Progress</h3>
          <div className="text-3xl font-bold text-primary">68%</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-textSub font-medium mb-2">Upcoming Sessions</h3>
          <div className="text-3xl font-bold text-textMain">2</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-textSub font-medium mb-2">Assignments Due</h3>
          <div className="text-3xl font-bold text-textMain">1</div>
        </div>
      </div>
    </div>
  );
}
