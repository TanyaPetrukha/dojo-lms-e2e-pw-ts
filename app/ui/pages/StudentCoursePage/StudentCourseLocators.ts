import { Locator } from "@playwright/test";
import { BaseLocator } from "@pages/BaseLocator";

export class StudentCoursePageLocators extends BaseLocator {
  readonly headingLocator: Locator = this.page.getByRole("heading", {
    level: 1,
  });

  readonly programChapterItemsLocator: Locator = this.page
    .getByRole("main")
    .getByRole("list")
    .getByRole("listitem");

  readonly programChapterLinksLocator: Locator = this.programChapterItemsLocator.getByRole("link");

  readonly enrollButtonLocator: Locator = this.page.getByRole("button", {
    name: "Записатися на курс",
  });

  readonly startLearningLinkLocator: Locator = this.page.getByRole("link", {
    name: "Перейти до навчання",
  });

  readonly signInToLearnLinkLocator: Locator = this.page.getByRole("link", {
    name: "Увійти для навчання",
  });

  readonly notFoundHeadingLocator: Locator = this.page.getByRole("heading", {
    name: "Сторінку не знайдено",
  });
}
