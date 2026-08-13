type RoadmapWeek = {
  id: string;
  title: string;
  order: number;
  lessonCount: number;
  lessonTitles: string[];
};

export default function CourseRoadmap({ weeks }: { weeks: RoadmapWeek[] }) {
  return (
    <section className="card">
      <h2 className="mb-1 text-lg font-semibold">Course roadmap</h2>
      <p className="mb-5 text-sm text-slate-500">
        {weeks.length}-week path — each week covers a focused topic with hands-on materials.
      </p>
      <ol className="relative space-y-0 border-l-2 border-brand-200 pl-6">
        {weeks.map((week, i) => (
          <li key={week.id} className="relative pb-6 last:pb-0">
            <span className="absolute -left-[1.6rem] top-0 flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
              {week.order}
            </span>
            <p className="font-semibold text-slate-900">{week.title}</p>
            <p className="mt-0.5 text-xs text-slate-500">
              {week.lessonCount} topic{week.lessonCount === 1 ? "" : "s"}
            </p>
            <ul className="mt-2 space-y-1 text-sm text-slate-600">
              {week.lessonTitles.map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="text-brand-500">•</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            {i < weeks.length - 1 && (
              <span className="absolute -left-[0.45rem] bottom-0 top-7 w-px bg-brand-100" aria-hidden />
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
