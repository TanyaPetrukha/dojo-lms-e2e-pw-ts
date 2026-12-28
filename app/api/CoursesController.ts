import { BaseController } from "./BaseController";
import type { CourseData } from "@interfaces/CourseInterface";
import type { RequestOptions } from "@interfaces/RequestInterface";

export class CoursesController extends BaseController {
  async createCourse(courseData: CourseData, options: RequestOptions = {}) {
    const response = await this.request.post("/api/courses", {
      data: courseData,
      failOnStatusCode: options.failOnStatusCode,
      headers: options.headers,
    });

    const json = await response.json();
    let id;

    if (options.failOnStatusCode) {
      id = json.id;
    }

    return { response, json, id };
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
