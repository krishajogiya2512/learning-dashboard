import { Flame, ArrowRight } from "lucide-react";

export default function HeroCard() {
  return (
    <section className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[24px] p-8 lg:p-12 relative overflow-hidden shadow-lg shadow-black/20 group h-full flex flex-col justify-center">

      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00d084]/15 rounded-full blur-[120px]" />

      {/* Content */}
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
          <Flame className="w-4 h-4 text-[#00d084]" />
          <span className="text-sm font-medium text-zinc-300">
            14 Day Learning Streak
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
          Welcome back,
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400">
            Krisha 👋
          </span>
        </h1>

        <p className="text-zinc-400 max-w-xl mb-8 text-lg">
          You've completed 80% of your current module. Keep up the great work and finish it today!
        </p>

        <button className="bg-[#00d084] hover:bg-[#00b370] text-black font-semibold px-6 py-3 rounded-xl flex items-center gap-2 transition-all duration-300">
          Continue Learning
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

    </section>
  );
}