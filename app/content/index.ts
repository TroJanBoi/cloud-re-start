import { modules } from "./modules";

export { modules };

/** เฉพาะ module ที่มีสรุปแล้ว */
export const publishedModules = modules.filter(
  ({ lessons }) => lessons.length > 0,
);

export function moduleHref(moduleSlug: string) {
  return `/${moduleSlug}` as const;
}

export function lessonHref(moduleSlug: string, lessonSlug: string) {
  return `/${moduleSlug}/${lessonSlug}` as const;
}

export function findModule(moduleSlug: string) {
  return publishedModules.find(({ slug }) => slug === moduleSlug);
}

export function findLesson(moduleSlug: string, lessonSlug: string) {
  const courseModule = findModule(moduleSlug);
  if (!courseModule) return null;

  const { lessons } = courseModule;
  const index = lessons.findIndex(({ slug }) => slug === lessonSlug);
  if (index === -1) return null;

  return {
    module: courseModule,
    lesson: lessons[index],
    previous: lessons[index - 1],
    next: lessons[index + 1],
  };
}
