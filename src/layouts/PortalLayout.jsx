import { Outlet } from 'react-router-dom';

export default function PortalLayout() {
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
        <div className="p-6">
          <span className="text-xl font-bold text-primary">EdTech Portal</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {/* Sidebar links will go here */}
          <div className="px-4 py-2 bg-secondary text-primary rounded-lg font-medium">Dashboard</div>
          <div className="px-4 py-2 text-textSub hover:bg-gray-50 rounded-lg cursor-pointer">My Courses</div>
          <div className="px-4 py-2 text-textSub hover:bg-gray-50 rounded-lg cursor-pointer">Assignments</div>
        </nav>
      </aside>
      
      <main className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 justify-between">
          <div className="font-medium">Student Dashboard</div>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
              JD
            </div>
          </div>
        </header>
        <div className="p-6 flex-1 overflow-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
