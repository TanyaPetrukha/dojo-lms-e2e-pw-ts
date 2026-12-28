import { Page } from "@playwright/test";
import { SignInPage } from "./SignInPage/SignInPage";
import { SignUpPage } from "./SignUpPage/SignUpPage";
import { DashboardPage } from "./DashboardPage/DashboardPage";
import { CoursesManagementPage } from "./CoursesManagementPage/CoursesManagementPage";
import { AdminCoursePage } from "./AdminCoursePage/AdminCoursePage";
import { AdminChapterPage } from "./AdminChapterPage/AdminChapterPage";
import { CoursesCatalogPage } from "./CoursesCatalogPage/CoursesCatalogPage";
import { StudentCoursePage } from "./StudentCoursePage/StudentCoursePage";
import { LessonPage } from "./LessonPage/LessonPage";

export class PageManager {
  readonly signInPage: SignInPage;
  readonly signUpPage: SignUpPage;
  readonly dashboardPage: DashboardPage;
  readonly coursesManagementPage: CoursesManagementPage;
  readonly adminCoursePage: AdminCoursePage;
  readonly adminChapterPage: AdminChapterPage;
  readonly coursesCatalogPage: CoursesCatalogPage;
  readonly studentCoursePage: StudentCoursePage;
  readonly lessonPage: LessonPage;

  constructor(page: Page) {
    this.signInPage = new SignInPage(page);
    this.signUpPage = new SignUpPage(page);
    this.dashboardPage = new DashboardPage(page);
    this.coursesManagementPage = new CoursesManagementPage(page);
    this.adminCoursePage = new AdminCoursePage(page);
    this.adminChapterPage = new AdminChapterPage(page);
    this.coursesCatalogPage = new CoursesCatalogPage(page);
    this.studentCoursePage = new StudentCoursePage(page);
    this.lessonPage = new LessonPage(page);
  }
}
