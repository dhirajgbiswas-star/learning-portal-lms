import type { LessonMaterial } from "@/lib/lessonContent";

export default function LessonMaterials({ material }: { material: LessonMaterial }) {
  return (
    <div className="mt-3 space-y-4 text-sm text-slate-700">
      <p className="text-slate-600">{material.overview}</p>

      <div>
        <h4 className="font-semibold text-slate-800">Learning objectives</h4>
        <ul className="mt-1 list-inside list-disc space-y-0.5">
          {material.objectives.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-semibold text-slate-800">Reading & notes</h4>
        <div className="mt-1 space-y-2 whitespace-pre-line leading-relaxed">
          {material.reading}
        </div>
      </div>

      {material.keyTerms && material.keyTerms.length > 0 && (
        <div>
          <h4 className="font-semibold text-slate-800">Key terms</h4>
          <ul className="mt-1 list-inside list-disc space-y-0.5">
            {material.keyTerms.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <h4 className="font-semibold text-slate-800">Practice exercises</h4>
        <ol className="mt-1 list-inside list-decimal space-y-1">
          {material.exercises.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
