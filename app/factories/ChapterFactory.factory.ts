import type { ChapterData } from "@interfaces/ChapterInterface.interface";
import { createUniqueId } from "./UniqueIdFactory.factory";

export function createChapterData(overrides: Partial<ChapterData> = {}): ChapterData {
  return {
    title: `E2E chapter ${createUniqueId()}`,
    notes: "Chapter notes created by e2e test",
    published: false,
    ...overrides,
  };
}
