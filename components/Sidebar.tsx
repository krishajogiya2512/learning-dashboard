import { Home, Compass, BookOpen, MessageSquare, Settings, LogOut } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-full md:w-24 lg:w-64 bg-white/5 backdrop-blur-md border-r border-white/10 flex flex-row md:flex-col justify-between items-center lg:items-start p-4 md:py-8 transition-all duration-300 z-50">
      <div className="flex flex-row md:flex-col items-center lg:items-start gap-8 w-full">
        <div className="flex items-center justify-center lg:justify-start gap-3 lg:px-4 w-full">
          <div className="w-10 h-10 rounded-xl bg-[#00d084] flex items-center justify-center shadow-[0_0_15px_rgba(0,208,132,0.4)]">
            <BookOpen className="w-6 h-6 text-black" />
          </div>
          <span className="text-xl font-bold hidden lg:block tracking-wide">LearnX</span>
        </div>

        <nav className="flex flex-row md:flex-col gap-2 w-full lg:px-2">
          <NavItem icon={<Home className="w-5 h-5" />} label="Dashboard" active />
          <NavItem icon={<Compass className="w-5 h-5" />} label="Discover" />
          <NavItem icon={<BookOpen className="w-5 h-5" />} label="Courses" />
          <NavItem icon={<MessageSquare className="w-5 h-5" />} label="Messages" />
        </nav>
      </div>

      <div className="flex flex-row md:flex-col gap-2 w-full lg:px-2 hidden md:flex">
        <NavItem icon={<Settings className="w-5 h-5" />} label="Settings" />
        <NavItem icon={<LogOut className="w-5 h-5" />} label="Log Out" className="hover:bg-red-500/10 hover:text-red-500" />
      </div>
    </aside>
  );
}

function NavItem({ icon, label, active, className = "" }: { icon: React.ReactNode; label: string; active?: boolean; className?: string }) {
  return (
    <button className={`flex items-center justify-center lg:justify-start gap-4 p-3 rounded-2xl transition-all duration-300 w-full group ${active ? "bg-[#00d084]/10 text-[#00d084]" : "text-zinc-400 hover:bg-white/5 hover:text-white"} ${className}`}>
      {icon}
      <span className="font-medium hidden lg:block">{label}</span>
    </button>
  );
}