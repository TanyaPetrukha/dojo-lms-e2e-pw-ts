import { createCourseData } from "@dataGenerator/CourseFactory";
import { createUniqueId } from "@dataGenerator/UniqueIdFactory";

export const newCatalogCourses = () => {
  const uniqueId = createUniqueId();

  return {
    uniqueId,
    publishedCourse: createCourseData({
      title: `Catalog ${uniqueId} published`,
      category: `category-${uniqueId}`,
      published: true,
    }),
    draftCourse: createCourseData({
      title: `Catalog ${uniqueId} draft`,
      category: `category-${uniqueId}`,
      published: false,
    }),
    otherCategoryCourse: createCourseData({
      title: `Catalog ${uniqueId} other`,
      category: `other-${uniqueId}`,
      published: true,
    }),
  };
};
