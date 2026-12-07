import { test } from "../src/fixtures/base.fixture";

test.describe("PIM", () => {
  test(
    "TC-PIM-001 Personal Information Management",
    { tag: ["@pim", "@smoke"] },
    async ({ flows, users, pimPage, pimAssertions }) => {
      await flows.auth.login(users.admin);
      await pimPage.navigateTo("PIM");
      await pimAssertions.expectPimPageHeader();
    },
  );
});
