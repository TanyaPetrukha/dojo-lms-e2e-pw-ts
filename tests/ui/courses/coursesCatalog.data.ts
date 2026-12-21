import { createCourseData } from "@factories/CourseFactory.factory";
import { createUniqueId } from "@factories/UniqueIdFactory.factory";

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
