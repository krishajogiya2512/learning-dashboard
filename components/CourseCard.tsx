import * as LucideIcons from "lucide-react";

type CourseCardProps = {
  title: string;
  progress: number;
  icon_name: string;
  featured?: boolean;
};

export default function CourseCard({
  title,
  progress,
  icon_name,
  featured = false,
}: CourseCardProps) {
  // Dynamically render the icon based on icon_name, fallback to BookOpen
  const IconComponent = (LucideIcons as any)[icon_name] || LucideIcons.BookOpen;

  return (
    <section className={`backdrop-blur-xl border rounded-[24px] p-6 shadow-lg shadow-black/20 group hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(0,208,132,0.15)] hover:bg-white/10 hover:border-[#00d084]/30 transition-all duration-300 relative overflow-hidden cursor-pointer flex flex-col h-full ${ featured ? "bg-[#00d084]/5 border-[#00d084]/30" : "bg-white/5 border-white/10"}`}>
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#00d084]/5 rounded-full blur-[40px] -mr-10 -mt-10 transition-all duration-500 group-hover:bg-[#00d084]/15" />
      
      <div className="relative z-10 flex flex-col h-full flex-1">
        <div className="flex justify-between items-start mb-6">
          <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-[#00d084] group-hover:text-black group-hover:border-[#00d084] transition-all duration-300 shadow-sm">
            <IconComponent className="w-6 h-6" />
          </div>
          <button className="text-zinc-500 hover:text-white transition-colors">
            <LucideIcons.MoreVertical className="w-5 h-5" />
          </button>
        </div>

        <h3 className="text-xl font-bold mb-1 text-white group-hover:text-[#00d084] transition-colors">{title}</h3>
        <p className="text-sm text-zinc-400 mb-8 flex-1">Keep going, you're doing great!</p>

        <div className="mt-auto pt-4">
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-medium text-zinc-300">Progress</span>
            <span className="text-sm font-bold text-[#00d084]">{progress}%</span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#00d084] rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
