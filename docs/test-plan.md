# Toolshop Release 2.4 – Test Plan

## 1. Scope

This test plan covers the product catalogue search, filtering and sorting functionality for Toolshop Release 2.4.

The following behaviours will be tested:

### Product search

- Search products by name.
- Match part of a product name anywhere in the name.
- Treat search as case-insensitive.
- Ignore leading and trailing spaces.
- Treat special characters as plain text without breaking the page.
- Show the full catalogue when the search is empty.
- Display a clear message when no products match.

### Category filtering

- Filter products by category.
- Verify that returned products belong to the selected category.

### Price filtering

- Filter products using a minimum and maximum price.
- Include products priced exactly at either boundary.
- Check how invalid price ranges are handled.

### Combined filters

- Apply search, category and price filters together.
- Verify that all active filters are respected.

### Sorting

- Sort by product name in ascending and descending order.
- Sort by price in ascending and descending order.
- Verify sorting applies across all matching results, not only the currently visible page.

### Results and performance

- Verify the displayed product count.
- Verify the no-results message.
- Check that search and filtering respond within approximately two seconds under normal conditions.

Both the user interface (UI) and API will be tested where appropriate.

## 2. Exclusions

The following areas are outside this test plan or are not included in the current release scope:

- User registration, login and authentication because they are not part of the Release 2.4 catalogue requirements.
- Shopping cart, checkout and payment processing because the release focuses on catalogue search, filtering and sorting.
- Creating, editing or deleting products because this is not permitted within the capstone scope.
- Direct database testing because testing will use the live application and API.
- Extensive load and stress testing because this is a functional release assessment, not a performance-testing project.
- CO₂ rating search or filtering because it is not specified in the release requirements.
- Mobile and accessibility testing are not included because the Product Owner has not decided whether they are in scope for this release. This remains an open scope question.
- Extensive cross-browser testing because the available time is focused on the core catalogue behaviours.

## 3. Assumptions and Product Owner Clarifications

The following table distinguishes confirmed requirements from unresolved assumptions.

| Area                     | Requirement, clarification or assumption                                                                                                                                                              | Source                                          |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| Search matching          | Search is case-insensitive and matches a substring anywhere in the product name.                                                                                                                      | Product Owner's answers                         |
| Empty search             | Submitting an empty search displays the full product catalogue.                                                                                                                                       | Product Owner's answers                         |
| Search spaces            | Leading and trailing spaces are ignored.                                                                                                                                                              | Product Owner's answers                         |
| Special characters       | Special characters are treated as plain text and must not break the application.                                                                                                                      | Product Owner's answers                         |
| Search input retention   | Whether the submitted search term remains visible in the input has not been specified. It will be recorded as an observation, not treated as a confirmed defect.                                      | Unresolved; manual observation                  |
| Searchable fields        | Search is by product name. Searching by price or CO₂ rating is not included in the stated catalogue search requirement.                                                                               | Release brief and API documentation             |
| Price boundaries         | Minimum and maximum price values are inclusive.                                                                                                                                                       | Product Owner's answers                         |
| Combined filters         | Search, category and price filters can be applied together, and all active filters must be respected.                                                                                                 | Product Owner's answers                         |
| Sorting and pagination   | Sorting applies to all matching results, not only the visible page.                                                                                                                                   | Product Owner's answers                         |
| Equal sort values        | Tie-breaking behaviour has not been specified. Tests will verify the primary sort order but will not require a particular order among products with equal values.                                     | Stated assumption; Product Owner did not decide |
| No results               | The application displays a clear message when no products match.                                                                                                                                      | Product Owner's answers                         |
| Performance              | Search and filtering should complete in approximately two seconds under normal conditions.                                                                                                            | Product Owner's answers                         |
| Maximum search length    | No maximum search length has been specified. No arbitrary maximum will be assumed; representative inputs will be tested and the open requirement documented.                                          | Unresolved; Product Owner did not decide        |
| Mobile and accessibility | Whether these are in scope for this release has not been decided. They are not included in this test execution unless the Product Owner confirms the scope.                                           | Unresolved; Product Owner did not decide        |
| Product count            | The displayed count should represent matching results, not only products visible on the current page. Verify against the brief before treating it as a release requirement.                           | Release brief / stated test assumption          |
| Decimal price precision  | Rounding and decimal precision at price-filter boundaries were not clarified. Tests will use exact prices available in the catalogue and will not assume a rounding rule.                             | Open question identified during QA review       |
| Invalid price range      | The exact validation message and behaviour for a minimum greater than the maximum have not been specified. The application should handle the input without crashing or presenting misleading results. | Stated assumption                               |

## 4. Risks

Likelihood and impact are initial QA estimates, not measured production statistics. The risks are ranked by their potential effect on the core catalogue experience.

| Rank | Risk                                                                                 | Likelihood | Impact | Planned response                                                                                             |
| ---- | ------------------------------------------------------------------------------------ | ---------- | ------ | ------------------------------------------------------------------------------------------------------------ |
| 1    | Search returns incorrect or irrelevant products.                                     | Medium     | High   | Test partial-name and case-insensitive search, plus unmatched terms.                                         |
| 2    | Combined filters return incorrect results or ignore an active filter.                | Medium     | High   | Test search, category and price filters together and verify every returned product satisfies all conditions. |
| 3    | Price boundaries are handled incorrectly.                                            | Medium     | High   | Test products at the exact minimum and maximum boundaries.                                                   |
| 4    | Sorting is incorrect or only applies to the current page.                            | Medium     | High   | Check sort order across multiple pages where available.                                                      |
| 5    | Category filtering returns products from unrelated categories.                       | Low        | High   | Verify returned products against the selected category.                                                      |
| 6    | Product count does not match the filtered results.                                   | Medium     | High   | Compare the displayed count with the total matching results.                                                 |
| 7    | Search or filtering is too slow.                                                     | Medium     | Medium | Measure representative operations under normal conditions against the approximately two-second expectation.  |
| 8    | Spaces or special characters cause unexpected search results or break the page.      | Medium     | Medium | Test leading/trailing whitespace and special-character inputs.                                               |
| 9    | Empty search fails to restore the full catalogue or the no-results state is unclear. | Medium     | Medium | Submit an empty search after a previous search and test a term with no matches.                              |
| 10   | Sorting removes or ignores active filters.                                           | Medium     | Medium | Sort after applying filters and verify that the matching set remains filtered.                               |
| 11   | Equal-value sorting is inconsistent.                                                 | Unknown    | Low    | Verify primary ordering only; document that tie-breaking is unspecified.                                     |
| 12   | Search input clears after submission unexpectedly.                                   | Medium     | Low    | Record the behaviour and seek clarification; do not report it as a defect without an agreed expected result. |

## 5. Test Scenarios

Scenarios are ordered with higher-risk behaviours first. Each expected result identifies its source.

The initial automation scope is deliberately limited to one UI case and one API case. The remaining scenarios will be run manually or considered for later automation.

| ID    | Scenario                                         | Steps                                                                                                                                     | Expected result                                                                             | Source                                                        | Type     | Automate?                                              |
| ----- | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | -------- | ------------------------------------------------------ |
| TS-01 | Search using a valid partial product name.       | Identify a product currently in the catalogue; enter a substring from its name and submit the search. Inspect the returned product names. | Matching products contain the entered substring in their names, regardless of its position. | Product Owner's answers; API documentation for search support | UI       | Yes – first UI automation case; implemented and passed |
| TS-02 | Search using different letter cases.             | Search for the same known term using lowercase and uppercase variants. Compare the result sets.                                           | Both searches return equivalent matching results.                                           | Product Owner's answers                                       | UI + API | No – manual initially                                  |
| TS-03 | Search using a product name that does not exist. | Enter a distinctive term that is not present in the current catalogue and submit.                                                         | No products match, and a clear no-results message is displayed rather than a blank page.    | Product Owner's answers                                       | UI       | No – manual initially                                  |

### TS-03 – Search for a Nonexistent Product

**Test Type:** Manual – UI  
**Execution Status:** PASS

**Test Steps Performed:**

1. Opened https://practicesoftwaretesting.com.
2. Entered `nonExistentProduct` in the search field.
3. Clicked the Search button.
4. Observed the search results.

**Expected Result:**
The application should return no matching products and display an appropriate no-results message.

**Actual Result:**
The application displayed:

- `0 products found for 'nonExistentProduct'`
- `There are no products found.`

No products were displayed.

**Conclusion:** PASS – The actual result matched the expected result.

**Defect Reference:** None. No defect identified.

**Evidence:** `docs/evidence/TS-03-nonexistent-product-search.png`
![alt text](image.png)
| TS-04 | Submit an empty search. | Search for a product, clear the search input and submit again. | The full product catalogue is displayed. | Product Owner's answers | UI + API | No – manual initially |
| TS-05 | Search with leading and trailing spaces. | Enter a valid search term with spaces before and after it. | Spaces are ignored and the same matching products are returned as for the trimmed term. | Product Owner's answers | UI + API | No – manual initially |
| TS-06 | Search using special characters. | Enter a search term containing special characters and submit. | Characters are treated as plain text; the application does not break or produce an unintended error. | Product Owner's answers | UI | No – manual initially |
| TS-07 | Filter products by category. | Select a known category and inspect the returned products. | All returned products belong to the selected category. | Release brief; API documentation | UI + API | No – manual initially |
| TS-08 | Filter products using a minimum and maximum price. | Enter a valid minimum and maximum price and apply the filter. | Only products within the selected price range are returned. | Release brief; API documentation | UI + API | No – manual initially |
| TS-09 | Include a product at the exact minimum price. | Use a known catalogue price as the minimum boundary and apply the range. | A product priced exactly at the minimum boundary is included. | Product Owner's answers | UI + API | No – manual initially |
| TS-10 | Include a product at the exact maximum price. | Use a known catalogue price as the maximum boundary and apply the range. | A product priced exactly at the maximum boundary is included. | Product Owner's answers | UI + API | No – manual initially |
| TS-11 | Submit an invalid price range. | Enter a minimum price greater than the maximum price and apply the filter. | The application handles the invalid range without crashing or presenting misleading results. The exact validation message is not specified. | Stated assumption | UI + API | No – manual initially |
| TS-12 | Combine search, category and price filters. | Choose a search term, a category and a price range that can be checked against current catalogue data. Send the equivalent API request and inspect every returned product. | Every returned product matches the search term, belongs to the selected category and falls within the inclusive price range. | Product Owner's answers; API documentation for supported API filtering | API | Yes – first API automation case; implemented and passed |
| TS-13 | Sort products by name ascending and descending. | Apply name ascending, inspect the order, then apply name descending. | Products are sorted alphabetically in the selected direction. | Release brief; API documentation | UI + API | No – manual initially |
| TS-14 | Sort products by price ascending and descending. | Apply price ascending, inspect the order, then apply price descending. | Products are sorted by price in the selected direction. | Release brief; API documentation | UI + API | No – manual initially |
| TS-15 | Verify sorting across multiple pages. | Use a result set with multiple pages, apply sorting and inspect results across pages. | Sorting applies to the complete matching result set, not just the visible page. | Product Owner's answers | UI + API | No – manual initially; next automation candidate |
| TS-16 | Verify filters remain active after sorting. | Apply a search or category filter, then change the sort order. | Results remain consistent with the active filter while their order changes. | Stated assumption based on combined-filter behaviour | UI | No – manual initially |
| TS-17 | Verify the displayed product count. | Apply a filter and compare the displayed count with the total matching results from the API. | The displayed count represents all matching products, not only products visible on the current page. | Release brief / stated test assumption; confirm exact wording in brief | UI + API | No – manual initially |
| TS-18 | Verify the no-results message. | Apply a search or filter combination that produces no matching products. | A clear no-results message is displayed instead of a blank or broken page. | Product Owner's answers | UI | No – manual initially |
| TS-19 | Check search and filtering response time. | Perform representative search and filter operations under normal conditions and record elapsed time. | Operations complete in approximately two seconds under normal conditions. | Product Owner's answers | UI + API | No – manual initially; measure manually first |
| TS-20 | Check search input after submission. | Enter a search term, submit it and inspect the input field. | Record whether the submitted term remains visible. The expected behaviour is not confirmed. | Unresolved; manual observation only | UI | No – manual observation |

### Automation order and selection

1. **TS-01 – UI product search:** Selected because search is a core feature and incorrect search results were ranked as the highest risk. The automated assertion verifies that returned product names match a known partial search term.

2. **TS-12 – API combined search, category and price filtering:** Selected because combined filtering is a high-risk requirement. The API response makes it practical to verify that every returned product satisfies all active conditions, including the inclusive price range.

**Next most important scenario left out:** TS-15, sorting across multiple pages, is the next candidate because incorrect global sorting could mislead users. It is left out of the first automation pass because it requires a suitable multi-page result set and additional ordering checks.

### Automation execution status

| Test             | Automation type                  | Result   | Evidence                                                |
| ---------------- | -------------------------------- | -------- | ------------------------------------------------------- |
| TS-01            | UI – Playwright                  | Passed   | `tests/search.spec.ts`; individual test run passed      |
| TS-12            | API – Playwright request fixture | Passed   | `tests/filters.api.spec.ts`; individual test run passed |
| Smoke test       | UI – Playwright                  | Passed   | `tests/smoke.spec.ts`                                   |
| Full local suite | Playwright                       | 3 passed | Full test run: 3 tests passed                           |

The automated tests were run independently and then as a complete local suite. The full local suite passed with three tests.

GitHub Actions CI verification is still pending. The remaining scenarios have not yet been confirmed as executed and must not be treated as passing.

## 6. Test Data and Environment

### Test data

The tests will use products already available in the Toolshop catalogue. Product IDs and catalogue counts will not be hard-coded because the catalogue may change.

The following data will be needed:

- A valid product name and a partial product-name search term.
- The same search term in different letter cases.
- A search term that does not match any product.
- A search term with leading and trailing spaces.
- A search term containing special characters.
- At least one known product category.
- Products with different prices.
- Products at known minimum and maximum price boundaries.
- A valid price range and an invalid range where the minimum exceeds the maximum.
- A combination of search term, category and price range with matching products for TS-12.
- A filter combination that returns no products.
- A result set with multiple pages, if available, to check sorting and counts.

Test data should be discovered from the current catalogue or API responses during test setup. Assertions should validate product attributes rather than rely on fixed product IDs or a fixed total catalogue count.

### Automated test data approach

The TS-12 API test discovers a suitable product from the existing catalogue before executing the combined-filter request.

It derives the search term, category ID and price boundaries from that product. It then sends one combined API request and checks that every returned product satisfies all active conditions.

This avoids hard-coded product IDs and fixed catalogue counts. The test also verifies that the dynamically selected seed product appears in the response.

### Test environment

#### UI environment

- Application: https://practicesoftwaretesting.com
- Browser: Chromium through Playwright.
- Testing method: Manual exploratory testing and automated UI tests.
- UI automation should use a page object, role-based locators where practical, and no fixed waits.

#### API environment

- API base URL: https://api.practicesoftwaretesting.com
- API documentation: Published Toolshop API documentation.
- Testing method: API requests and automated API tests using TypeScript and Playwright's request fixture.
- Confirm the exact parameter names and request format from the API documentation and observed application requests before implementing each request.

#### Automation project setup

- Language: TypeScript
- Test framework: Playwright Test
- Test configuration: `playwright.config.ts`
- Environment variables: `.env`
- UI page object: `pages/home.page.ts`
- UI test: `tests/search.spec.ts`
- API test: `tests/filters.api.spec.ts`
- Smoke test: `tests/smoke.spec.ts`

Environment variables and credentials must remain outside committed source files. No credentials, tokens or other secrets should be committed to the repository.

### Evidence to collect

- Screenshots of important UI results.
- API request details and response bodies, excluding credentials and tokens.
- Actual and expected results for failed tests.
- Playwright test output and traces for failures.
- Response-time measurements for representative operations.
- Defect reports for confirmed failures.
- Evidence of the GitHub Actions CI result.

## 7. Release Criteria

The release recommendation will be based on executed test results, supporting evidence and the severity of outstanding defects. A test that has not been run is not a passing test.

### SHIP

Recommend SHIP when:

- All in-scope, high-priority catalogue scenarios have been executed and passed.
- Search results match the confirmed product-name behaviour.
- Category and price filters return correct results.
- Combined filters work correctly and respect every active condition.
- Price boundaries are inclusive.
- Sorting works in both directions and across all matching results before pagination.
- Product counts and no-results messages are accurate.
- Search and filtering meet the approximately two-second response expectation under normal conditions, based on recorded measurements.
- There are no unresolved critical or high-impact defects.
- The selected automated UI and API tests pass, and their results are available as evidence.
- The test suite can be run using the documented setup and the CI result has been reviewed.

### HOLD

Recommend HOLD when any of the following applies:

- Search returns incorrect or unrelated products.
- Category or price filtering returns incorrect results.
- Combined filters fail or ignore active filter conditions.
- Products priced exactly at the minimum or maximum boundary are incorrectly excluded.
- Sorting produces incorrect ordering or fails across pages.
- Product counts are materially inaccurate.
- Empty searches or special-character inputs break the application or produce results contrary to the confirmed requirements.
- Search or filtering consistently exceeds the approximately two-second expectation under normal conditions.
- A critical or high-impact defect remains unresolved.
- Essential release requirements have not been tested and there is insufficient evidence to assess their behaviour.

### SHIP WITH KNOWN RISKS

Recommend SHIP WITH KNOWN RISKS when:

- Essential catalogue behaviours have been tested and work correctly.
- No critical defects remain.
- Any outstanding defects are low or manageable in impact.
- Remaining risks and untested areas are documented, including their potential impact and any available workaround.
- The Product Owner or relevant release decision-maker is informed and accepts the outstanding risks.
- The available evidence supports a conditional release recommendation.

### Final recommendation

The final release decision will be made after executing the planned tests, reviewing the evidence, documenting confirmed defects and assessing remaining risks.

The recommendation will distinguish between verified test results, unresolved questions and assumptions. Passing the automated tests alone will not be treated as proof that the entire release is ready.
