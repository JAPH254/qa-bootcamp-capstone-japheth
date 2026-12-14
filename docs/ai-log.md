# AI Usage Log – QA Bootcamp Capstone

**Project:** Toolshop – QA Bootcamp Capstone  
**Focus:** UI Testing, API Testing, Test Automation and Release Readiness  
**Tools:** ChatGPT, Playwright, TypeScript, GitHub Actions, Postman/API testing tools

---

## 1. Purpose of AI Usage

AI was used as a supporting tool throughout the QA bootcamp capstone to assist with test planning, test automation, debugging, test validation and technical documentation.

The primary objective was to improve productivity and understanding while maintaining responsibility for test implementation, execution, validation and final QA decisions.

AI was treated as an assistant rather than an authority. All important suggestions were reviewed against the actual application behaviour and test evidence.

## 2. AI Prompts and Their Purpose

| Activity | Prompt / Request Summary | Why I Used This Prompt | Outcome |
|---|---|---|---|
| Test planning | Help me identify reliable test scenarios for the Toolshop application and prioritize them based on risk. | To identify meaningful scenarios and avoid spending time on low-value tests. | Helped structure test coverage around important user and API workflows. |
| Playwright implementation | Guide me through implementing a product search test using Playwright and TypeScript with a Page Object Model. | To improve test organization and maintainability. | Helped structure reusable page-object methods and automated assertions. |
| Search debugging | Help me investigate why my product search assertion is failing when the locator returns fewer products than expected. | To understand whether the issue was with the application, locator or assertion. | Helped investigate locator behaviour and correct unrealistic expectations. |
| API testing | Help me implement and validate API tests for product filtering and combined search criteria. | To verify backend behaviour independently of the UI. | Supported API test development and response validation. |
| API debugging | Help me investigate unexpected HTTP status codes when submitting API requests with missing or invalid fields. | To understand API validation behaviour and distinguish different error responses. | Helped investigate request payloads and actual API responses. |
| Test cleanup | Help me ensure test-created resources are cleaned up after execution. | To avoid leaving test data behind and improve test isolation. | Supported cleanup through test teardown logic. |
| CI configuration | Help me understand how to configure automated Playwright test execution through GitHub Actions. | To move beyond local execution and introduce continuous integration. | Supported CI workflow planning and troubleshooting. |
| QA documentation | Help me organize test plans, defect reports and release recommendations using clear QA reporting practices. | To make the deliverables understandable to other team members and stakeholders. | Improved documentation structure and traceability. |

*Note: These are summaries of the prompts and requests used during the work, not verbatim transcripts.*

## 3. Useful AI Suggestions

### Suggestion 1: Use the Page Object Model

AI recommended separating page interactions from test assertions through the Page Object Model.

**How I applied it:**

I used a dedicated home page object to manage search interactions and reusable locators.

For example:

```typescript
async searchFor(product: string) {
  await this.searchInput.fill(product);
  await this.searchButton.click();
}
```

This helped reduce duplication and made test maintenance easier.

### Suggestion 2: Use API testing to complement UI testing

AI recommended testing backend functionality independently rather than relying entirely on browser-based tests.

**How I applied it:**

I selected API testing scenarios, including combined product filtering, to verify backend behaviour directly.

This complemented UI testing by allowing failures to be investigated at different application layers.

### Suggestion 3: Clean up test data

AI highlighted the importance of isolating tests and removing resources created during API testing.

**How I applied it:**

I used teardown logic to delete test-created cart resources after execution.

This reduced the possibility of test data affecting subsequent runs.

---

## 4. AI Mistakes and Missed Points

### Example 1: Incorrect assumptions about search result counts

**What happened:**

During the product search automation, an assertion expected an unrealistic number of matching products.

One failure reported:

- Expected: 999
- Received: 4

**Why this was a problem:**

The assertion did not reflect the actual application behaviour or the available matching products.

**How I addressed it:**

I investigated the locator and application response, then adjusted the validation approach to focus on actual search results rather than an arbitrary expected count.

**Lesson learned:**

Assertions should be based on application requirements and reliable test data, not assumptions.

### Example 2: Incorrect assumptions about API error responses

**What happened:**

During API testing, a request involving a missing quantity field initially returned an unexpected 404 response. Further investigation produced a 422 response with the message:

`The quantity field is required.`

**Why this mattered:**

The initial response did not establish that the API's field validation was working as expected.

**How I addressed it:**

I investigated the request endpoint, payload and response body to understand the actual validation behaviour.

**Lesson learned:**

API tests should validate both HTTP status codes and meaningful response content. An unexpected status code should be investigated rather than automatically treated as the expected result.

---

## 5. AI-Generated Code Reviewed or Modified

The following examples represent code patterns used and reviewed during the automation work.

### Example 1: Search functionality

**Code pattern:**

```typescript
async searchFor(product: string) {
  await this.searchInput.fill(product);
  await this.searchButton.click();
}
```

**My review:**

I verified that the selectors matched the actual Toolshop interface and that the search action produced the expected results.

**Reason for review:**

A syntactically correct test is not necessarily a reliable test. Locators and expected behaviour must match the actual application.

### Example 2: API test cleanup

**Code pattern:**

```typescript
test.afterEach(async () => {
  if (cartId) {
    await deleteCart(cartId);
  }
});
```

**My review:**

I checked that cleanup was performed only when a test-created cart identifier was available and that the deletion response was handled appropriately.

**Reason for review:**

Test isolation is important. Resources created during one test should not unnecessarily affect another test.

### Example 3: Search result validation

**Code pattern:**

```typescript
const products = page.locator(
  '[data-test="product-name"]'
);

await expect(products.first()).toBeVisible();
```

**My review:**

I considered whether checking visibility alone was sufficient and ensured that the test also validated the actual search results against the expected product criteria.

**Reason for review:**

A visible product does not automatically prove that the search functionality is returning correct results.

---

## 6. Human Verification and Accountability

Throughout the project, I maintained responsibility for:

1. Reviewing AI-generated suggestions before implementation.
2. Running automated tests locally using Playwright.
3. Investigating failed assertions and unexpected API responses.
4. Checking actual application behaviour before changing test expectations.
5. Reviewing test results and identifying gaps in coverage.
6. Ensuring documentation reflected the available testing evidence.
7. Making release recommendations based on evidence rather than AI-generated conclusions.

AI suggestions were not considered proof that a feature worked. Actual execution results and application behaviour remained the primary source of truth.

## 7. Limitations of AI Usage

Some limitations encountered during the project included:

- AI could suggest technically valid assertions that did not accurately represent the application's behaviour.
- AI could make assumptions about API responses without considering the actual endpoint implementation.
- Suggested locators sometimes required adjustment to match the application's real DOM structure.
- AI could not independently establish release readiness without complete and verified test evidence.
- Generated documentation required review to ensure that it did not claim unperformed testing activities.

These limitations reinforced the importance of independent verification and critical thinking.

## 8. Final Reflection

Using AI throughout this QA bootcamp improved my ability to approach test automation, API validation, debugging and QA documentation.

The most valuable lesson was that AI can accelerate problem-solving, but it cannot replace the responsibility of a QA engineer to understand the application, validate assumptions, investigate failures and provide reliable evidence.

I learned to treat AI-generated code and recommendations as proposals that must be tested and reviewed before acceptance.

**Final position:** AI supported my QA workflow, but the final implementation, verification and release assessment remained my responsibility.