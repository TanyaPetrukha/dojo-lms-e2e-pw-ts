export interface CourseData {
  title: string;
  description: string;
  category: string;
  published: boolean;
}

export interface CourseIdResponse {
  id: string;
}

export interface CourseInfo {
  id: string;
  title: string;
  description: string;
  category: string;
  published: number;
}

export interface CourseDetailResponse {
  course: CourseInfo;
  chapters: { id: string; title: string }[];
  enrolled: boolean;
}

export interface ErrorResponse {
  error: string;
}
