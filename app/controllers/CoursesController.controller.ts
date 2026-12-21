import { BaseController } from "./BaseController.controller";
import type { CourseData, CourseIdResponse } from "@interfaces/CourseInterface.interface";

export class CoursesController extends BaseController {
  async createCourse(courseData: CourseData) {
    const response = await this.request.post("/api/courses", {
      data: courseData,
    });
    return response;
  }

  async createCourseWithOrigin(courseData: CourseData, origin: string) {
    const response = await this.request.post("/api/courses", {
      data: courseData,
      headers: { origin },
    });
    return response;
  }

  async createCourseId(courseData: CourseData) {
    const response = await this.createCourse(courseData);
    if (response.status() !== 201) {
      throw new Error(`Create course failed: ${response.status()} ${await response.text()}`);
    }
    const { id } = (await response.json()) as CourseIdResponse;
    return id;
  }

  async updateCourse(courseId: string, courseData: CourseData) {
    const response = await this.request.patch(`/api/courses/${courseId}`, {
      data: courseData,
    });
    return response;
  }

  async deleteCourse(courseId: string) {
    const response = await this.request.delete(`/api/courses/${courseId}`);
    return response;
  }

  async getCourse(courseId: string) {
    const response = await this.request.get(`/api/courses/${courseId}`);
    return response;
  }

  async getAdminCourse(courseId: string) {
    const response = await this.request.get(`/api/admin/courses/${courseId}`);
    return response;
  }

  async enrollCourse(courseId: string) {
    const response = await this.request.post(`/api/courses/${courseId}/enroll`);
    return response;
  }

  async addStudent(courseId: string, email: string) {
    const response = await this.request.post(`/api/courses/${courseId}/students`, { data: { email } });
    return response;
  }

  async removeStudent(courseId: string, email: string) {
    const response = await this.request.delete(`/api/courses/${courseId}/students`, { data: { email } });
    return response;
  }

  async getAdminCourses() {
    const response = await this.request.get("/api/admin/courses");
    return response;
  }
}
