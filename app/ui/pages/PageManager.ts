import { Page } from "@playwright/test";
import { SignInPage } from "./SignInPage/SignInPage";
import { SignUpPage } from "./SignUpPage/SignUpPage";
import { DashboardPage } from "./DashboardPage/DashboardPage";
import { AdminCoursesPage } from "./AdminCoursesPage/AdminCoursesPage";
import { AdminCoursePage } from "./AdminCoursePage/AdminCoursePage";
import { AdminChapterPage } from "./AdminChapterPage/AdminChapterPage";
import { CoursesCatalogPage } from "./CoursesCatalogPage/CoursesCatalogPage";
import { CoursePage } from "./CoursePage/CoursePage";
import { LessonPage } from "./LessonPage/LessonPage";

export class PageManager {
  readonly signInPage: SignInPage;
  readonly signUpPage: SignUpPage;
  readonly dashboardPage: DashboardPage;
  readonly adminCoursesPage: AdminCoursesPage;
  readonly adminCoursePage: AdminCoursePage;
  readonly adminChapterPage: AdminChapterPage;
  readonly coursesCatalogPage: CoursesCatalogPage;
  readonly coursePage: CoursePage;
  readonly lessonPage: LessonPage;

  constructor(page: Page) {
    this.signInPage = new SignInPage(page);
    this.signUpPage = new SignUpPage(page);
    this.dashboardPage = new DashboardPage(page);
    this.adminCoursesPage = new AdminCoursesPage(page);
    this.adminCoursePage = new AdminCoursePage(page);
    this.adminChapterPage = new AdminChapterPage(page);
    this.coursesCatalogPage = new CoursesCatalogPage(page);
    this.coursePage = new CoursePage(page);
    this.lessonPage = new LessonPage(page);
  }
}
