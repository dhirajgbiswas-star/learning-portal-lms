export type LessonMaterial = {
  overview: string;
  objectives: string[];
  reading: string;
  keyTerms?: string[];
  exercises: string[];
};

export type CourseReference = {
  label: string;
  url: string;
};

const REFS_MARKER = "\n__REFS__";

export function parseLessonContent(raw: string): LessonMaterial | null {
  try {
    const parsed = JSON.parse(raw) as LessonMaterial;
    if (parsed.overview && parsed.objectives && parsed.reading) return parsed;
    return null;
  } catch {
    return null;
  }
}

export function parseCourseDescription(description: string): {
  description: string;
  references: CourseReference[];
} {
  const idx = description.indexOf(REFS_MARKER);
  if (idx === -1) return { description, references: [] };
  const text = description.slice(0, idx).trim();
  try {
    const references = JSON.parse(description.slice(idx + REFS_MARKER.length)) as CourseReference[];
    return { description: text, references };
  } catch {
    return { description, references: [] };
  }
}
