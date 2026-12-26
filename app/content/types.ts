import type { ReactNode } from "react";

export type LessonSection = {
  /** ใช้เป็น anchor ใน URL และสารบัญ */
  id: string;
  title: string;
  body: ReactNode;
};

export type SelfCheckQuestion = { question: string; answer: string };

export type Lesson = {
  slug: string;
  title: string;
  summary: string;
  sourceUrl: string;
  sections: LessonSection[];
  takeaways: string[];
  selfCheck: SelfCheckQuestion[];
};

export type CourseModule = {
  slug: string;
  title: string;
  description?: string;
  /** ว่างไว้ได้ถ้ายังไม่ได้เขียนสรุป หน้าแรกจะแสดงชื่อแบบยังกดไม่ได้ */
  lessons: Lesson[];
};
