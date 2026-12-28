import { type BrowserContext, expect, type Page, test as base } from "@playwright/test";
import { checkPageConsoleError } from "@utils/console/checkPageConsoleError";
import { type ConsoleErrorRule, knownConsoleErrors } from "@utils/console/knownConsoleErrors";

type Options = {
  ignoredConsoleErrors: ConsoleErrorRule[];
  failOnConsoleErrors: boolean;
};

type ConsoleErrorsTracker = {
  errors: string[];
  trackContext: (context: BrowserContext) => void;
};

type Fixtures = {
  consoleErrors: ConsoleErrorsTracker;
};

const isFailOnConsoleErrors = /^(1|true|yes|on)$/i.test(process.env.FAIL_ON_CONSOLE_ERRORS?.trim() ?? "");

export const test = base.extend<Options & Fixtures>({
  ignoredConsoleErrors: [[], { option: true }],
  failOnConsoleErrors: [isFailOnConsoleErrors, { option: true }],

  consoleErrors: [
    async ({ ignoredConsoleErrors, failOnConsoleErrors }, use, testInfo) => {
      const errors: string[] = [];
      const rules = [...knownConsoleErrors, ...ignoredConsoleErrors];
      const stopTrackingList: (() => void)[] = [];

      const trackPage = (page: Page) => {
        const stopTracking = checkPageConsoleError(page, errors, rules);
        stopTrackingList.push(stopTracking);
      };

      const trackContext = (context: BrowserContext) => {
        context.pages().forEach(trackPage);
        context.on("page", trackPage);
        stopTrackingList.push(() => context.off("page", trackPage));
      };

      const consoleErrors: ConsoleErrorsTracker = { errors, trackContext };
      await use(consoleErrors);

      stopTrackingList.forEach((stopTracking) => stopTracking());

      if (errors.length === 0) return;

      const summary = `${errors.length} console error(s) found`;
      const report = `${summary}.\n\n${errors.join("\n\n")}`;
      await testInfo.attach("console-errors.txt", {
        body: report,
        contentType: "text/plain",
      });

      const isTestPassed = testInfo.status === testInfo.expectedStatus;

      if (failOnConsoleErrors && isTestPassed) {
        expect(errors, summary).toEqual([]);
      }

      if (!failOnConsoleErrors) {
        console.warn(`[${testInfo.title}] ${report}`);
      }
    },
    { auto: true, box: true, title: "console error tracker" },
  ],

  context: async ({ context, consoleErrors }, use) => {
    consoleErrors.trackContext(context);
    await use(context);
  },
});
