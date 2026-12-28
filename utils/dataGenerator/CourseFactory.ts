import type { CourseData } from "@interfaces/CourseInterface";
import { createUniqueId } from "./UniqueIdFactory";

export function createCourseData(
  overrides: {
    title?: string;
    description?: string;
    category?: string;
    published?: boolean;
  } = {},
): CourseData {
  return {
    title: `E2E course ${createUniqueId()}`,
    description: "Course created by e2e test",
    category: "e2e",
    published: false,
    ...overrides,
  };
}
