import { supabase } from "../lib/supabase";
import ActivityCard from "../components/ActivityCard";
import CourseCard from "../components/CourseCard";
import HeroCard from "../components/HeroCard";
import Sidebar from "../components/Sidebar";

export default async function Home() {
  const { data: courses } = await supabase
    .from("courses")
    .select("*");

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_right,rgba(0,208,132,0.08),transparent_35%),linear-gradient(to_bottom_right,#050807,#000000,#07120f)] text-white flex flex-col md:flex-row font-sans selection:bg-[#00d084] selection:text-black">
      <Sidebar />

      <section className="flex-1 p-6 md:p-8 lg:p-10 h-screen overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-8 pb-10">

          {/* Hero + Activity */}
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <HeroCard />
            </div>

            <div>
              <ActivityCard />
            </div>
          </div>

          {/* Courses Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Your Courses
              </h2>

              <p className="text-zinc-500 text-sm mt-1">
                {courses?.length || 0} courses in progress
              </p>
            </div>

            <button className="text-sm font-medium text-[#00d084] hover:text-white transition-colors">
              View All
            </button>
          </div>

          {/* Courses Grid */}
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
            {courses?.map((course) => (
              <CourseCard
                key={course.id}
                title={course.title}
                progress={course.progress}
                icon_name={course.icon_name}
              />
            ))}
          </div>

        </div>
      </section>
    </main>
  );
}