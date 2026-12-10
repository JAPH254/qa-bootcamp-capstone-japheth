# Toolshop Release 2.4 – Test Plan

## 1. Scope

This test plan covers the product catalogue search, filtering and sorting functionality for Toolshop Release 2.4.

The following behaviours will be tested:

- **Product search**
  - Search products by name.
  - Partial and case-insensitive search.
  - Leading and trailing spaces.
  - Empty search.
  - Special characters.
  - Search with no matching products.
- **Category filtering**
  - Filter products by category.
  - Verify that returned products belong to the selected category.
- **Price filtering**
  - Filter products using a minimum and maximum price.
  - Verify inclusive minimum and maximum boundaries.
  - Test invalid price ranges.
- **Combined filters**
  - Apply search, category and price filters together.
  - Verify that all active filters are respected.
- **Sorting**
  - Sort by product name in ascending and descending order.
  - Sort by price in ascending and descending order.
  - Verify sorting applies across all matching results, not only the currently visible page.
- **Results and performance**
  - Verify the displayed product count.
  - Verify the no-results message.
  - Check that search and filtering respond within approximately two seconds under normal conditions.

Both the user interface (UI) and API will be tested where appropriate.

## 2. Exclusions

The following areas are outside this test plan:

- User registration, login and authentication because they are not part of the Release 2.4 catalogue requirements.
- Shopping cart, checkout and payment processing because the release focuses on catalogue search, filtering and sorting.
- Creating, editing or deleting products because this is not permitted within the capstone scope.
- Direct database testing because testing will use the live application and API.
- Extensive load and stress testing because this is a functional release assessment, not a performance-testing project.
- CO₂ rating search or filtering because it is not specified in the release requirements.
- Mobile and accessibility testing because these requirements have not yet been defined by the product owner.
- Extensive cross-browser testing because the available time is focused on the core catalogue behaviours.

## 3. Assumptions

The following assumptions and clarifications will guide testing:

| Area | Assumption or clarification |
|---|---|
| Search matching | Search is case-insensitive and matches a substring anywhere in the product name. |
| Empty search | Submitting an empty search displays the full product catalogue. |
| Search spaces | Leading and trailing spaces are trimmed before searching. |
| Special characters | Special characters are treated as plain text and must not break the application. |
| Search input | The submitted search term should remain visible in the input. This is an expectation to verify, not a confirmed product-owner requirement. |
| Searchable fields | Search is based on product names. Searching by price or CO₂ rating is not included. |
| Price boundaries | Minimum and maximum price values are inclusive. |
| Combined filters | Search, category and price filters can be applied together. |
| Sorting and pagination | Sorting applies to all matching results before pagination. |
| Equal sort values | Tie-breaking behaviour has not been specified. The test will check the primary sort order without requiring a particular order for equal values. |
| No results | The application displays a clear message when no products match. |
| Performance | Search and filtering should take approximately two seconds under normal conditions. |
| Maximum search length | No maximum search length has been specified. |
| Product count | The displayed count should represent the matching results, not just the products visible on the current page. |

## 4. Risks

Likelihood and impact are initial QA estimates, not measured production statistics.

| Rank | Risk | Likelihood | Impact | Planned response |
|---|---|---|---|---|
| 1 | Search returns incorrect or irrelevant products. | Medium | High | Test partial, case-insensitive and unmatched searches. |
| 2 | Combined filters return incorrect results. | Medium | High | Test search, category and price filters together. |
| 3 | Price boundaries are handled incorrectly. | Medium | High | Test products at the exact minimum and maximum prices. |
| 4 | Sorting is incorrect or only applies to the current page. | Medium | High | Check sort order across multiple pages where available. |
| 5 | Product count does not match the filtered results. | Medium | High | Compare the displayed count with the matching API results. |
| 6 | Search or filtering is too slow. | Medium | Medium | Check response time under normal conditions. |
| 7 | Empty results are displayed unclearly. | Low | Medium | Search for a value that has no matching products. |
| 8 | Spaces or special characters cause unexpected search results. | Medium | Medium | Test whitespace and special-character inputs. |
| 9 | Category filtering returns products from unrelated categories. | Low | High | Verify returned products against their category. |
| 10 | Sorting removes or ignores active filters. | Medium | Medium | Sort after applying filters and verify the results remain filtered. |
| 11 | Empty search fails to restore the full catalogue. | Medium | Medium | Submit an empty search after a previous search. |
| 12 | Search input clears after submission. | Medium | Low | Observe whether the input retains the submitted term. |

## 5. Scenarios

The scenarios are prioritised according to the risks above. Expected-result sources are identified for each scenario.

| ID | Scenario | Steps | Expected result | Source of expected result | Type | Automate? |
|---|---|---|---|---|---|---|
| TS-01 | Search using a valid partial product name. | Enter a known partial product name and submit the search. | Results contain products whose names match the search term. | Product owner's answers; API documentation | UI + API | Yes – UI |
| TS-02 | Search using different letter cases. | Search for the same product name using lowercase and uppercase letters. | Both searches return equivalent matching results. | Product owner's answers | UI + API | Yes – API |
| TS-03 | Search using a product name that does not exist. | Enter a random term that is not present in the catalogue and submit. | No products match, and a clear no-results message is displayed. | Product owner's answers | UI | Yes – UI |
| TS-04 | Submit an empty search. | Search for a product, clear the search input and submit again. | The full product catalogue is displayed. | Product owner's answers | UI + API | Yes – UI |
| TS-05 | Search with leading and trailing spaces. | Enter a valid search term with spaces before and after it. | Spaces are trimmed and matching products are returned. | Product owner's answers | UI + API | Yes – API |
| TS-06 | Search using special characters. | Enter a search term containing special characters. | Characters are treated as plain text; the application does not break or produce an unintended error. | Product owner's answers | UI + API | Yes – API |
| TS-07 | Filter products by category. | Select a known category and inspect the returned products. | All returned products belong to the selected category. | Release brief; API documentation | UI + API | Yes – API |
| TS-08 | Filter products using a minimum and maximum price. | Enter a valid minimum and maximum price and apply the filter. | Only products within the selected price range are returned. | Release brief; API documentation | UI + API | Yes – API |
| TS-09 | Include a product at the exact minimum price. | Set the minimum price to the price of a known product and apply the filter. | The product at the minimum boundary is included. | Product owner's answers | UI + API | Yes – API |
| TS-10 | Include a product at the exact maximum price. | Set the maximum price to the price of a known product and apply the filter. | The product at the maximum boundary is included. | Product owner's answers | UI + API | Yes – API |
| TS-11 | Submit an invalid price range. | Enter a minimum price greater than the maximum price and apply the filter. | The application handles the invalid range clearly without returning misleading results or breaking. Exact validation behaviour remains to be confirmed. | Stated assumption | UI + API | Yes – API |
| TS-12 | Combine search, category and price filters. | Enter a search term, select a category, set a price range and apply the filters. | Every returned product satisfies all active filter conditions. | Product owner's answers | UI + API | Yes – API |
| TS-13 | Sort products by name ascending and descending. | Apply name ascending, inspect the order, then apply name descending. | Products are sorted alphabetically in the selected direction. | Release brief; API documentation | UI + API | Yes – API |
| TS-14 | Sort products by price ascending and descending. | Apply price ascending, inspect the order, then apply price descending. | Products are sorted by price in the selected direction. | Release brief; API documentation | UI + API | Yes – API |
| TS-15 | Verify sorting across multiple pages. | Use a result set with multiple pages, apply sorting and inspect results across pages. | Sorting applies to the complete matching result set, not just the visible page. | Product owner's answers | UI + API | Yes – API |
| TS-16 | Verify filters remain active after sorting. | Apply a search or category filter, then change the sort order. | Results remain consistent with the active filter while their order changes. | Stated assumption | UI | Yes – UI |
| TS-17 | Verify the displayed product count. | Apply a filter and compare the displayed count with the total matching results from the API. | The displayed count represents all matching products, not only visible products. | Release brief; stated assumption | UI + API | Yes – UI/API comparison |
| TS-18 | Verify the no-results message. | Apply a search or filter combination that produces no matching products. | A clear no-results message is displayed instead of a blank or broken page. | Product owner's answers | UI | Yes – UI |
| TS-19 | Check search and filtering response time. | Perform representative search and filter operations under normal conditions and record elapsed time. | Operations complete in approximately two seconds under normal conditions. | Product owner's answers | UI + API | Yes – API timing check |
| TS-20 | Check search input after submission. | Enter a search term, submit it and inspect the input field. | Record whether the submitted term remains visible. The expected behaviour is not confirmed. | Stated assumption | UI | No – manual observation |

**Automation priorities**

- UI automation: TS-01, TS-03 and TS-04 are initial candidates because they cover core search behaviour and visible results.
- API automation: TS-02, TS-07, TS-08 and TS-12 are initial candidates because they cover search, category, price and combined-filter behaviour.
- Additional scenarios can be automated after the first tests are stable.
- TS-20 remains a manual observation until the expected input-retention behaviour is clarified.

## 6. Test data and environment

### Test data

The tests will use products already available in the Toolshop catalogue. Product IDs and catalogue counts will not be hard-coded because the catalogue may change.

The following data will be needed:

- A valid product name and partial product-name search term.
- A product name with different letter cases.
- A search term that does not match any product.
- A search term with leading and trailing spaces.
- A search term containing special characters.
- At least one known product category.
- Products with different prices.
- Products at known minimum and maximum price boundaries.
- A valid price range and an invalid range where the minimum exceeds the maximum.
- A filter combination that returns matching products.
- A filter combination that returns no products.
- A result set with multiple pages, if available, to check sorting and counts.

### Test environment

**UI environment**
- Application: https://practicesoftwaretesting.com
- Browser: Chromium through Playwright.
- Testing method: Manual exploratory testing and automated UI tests.

**API environment**
- API base URL: https://api.practicesoftwaretesting.com
- API documentation: the published Toolshop API documentation.
- Testing method: API requests and automated API tests using TypeScript and Playwright.

### Evidence to collect

- Screenshots of important UI results.
- API request details and response bodies.
- Actual and expected results for failed tests.
- Playwright test output and traces for failures.
- Response-time measurements for representative operations.
- Defect reports for confirmed failures.

No credentials, tokens or other secrets should be committed to the repository.

## 7. Release criteria

The release recommendation will be based on the test results and the severity of any outstanding defects.

### Ship

Recommend **SHIP** when:

- All critical catalogue search, filtering and sorting scenarios pass.
- Search results match the expected product-name behaviour.
- Category and price filters return correct results.
- Combined filters work correctly.
- Price boundaries are inclusive.
- Sorting works in both directions and across all matching results before pagination.
- Product counts and no-results messages are accurate.
- Search and filtering meet the approximately two-second response expectation under normal conditions.
- There are no unresolved critical or high-impact defects.
- Automated UI and API tests pass, with evidence available.

### Hold

Recommend **HOLD** when:

- Search returns incorrect or unrelated products.
- Category or price filtering returns incorrect results.
- Combined filters fail or ignore active filter conditions.
- Price boundary values are incorrectly excluded.
- Sorting produces incorrect ordering or fails across pages.
- Product counts are materially inaccurate.
- The application breaks when handling empty searches or special characters.
- Critical functionality is unavailable or consistently fails.
- A critical or high-impact defect remains unresolved.
- There is insufficient evidence to establish whether essential release requirements work.

### Ship with known risks

Recommend **SHIP WITH KNOWN RISKS** when:

- All essential catalogue behaviours work.
- No critical defects remain.
- Any outstanding defects are low or manageable in impact.
- The remaining risks are documented with their impact and possible workaround.
- The product owner or relevant release decision-maker is informed and accepts the outstanding risks.
- The available test evidence supports a conditional release recommendation.

### Final recommendation

The final release decision will be made after executing the planned tests, reviewing the evidence, documenting confirmed defects and assessing any remaining risks.

The recommendation will distinguish between verified test results, unresolved questions and assumptions. Passing the automated tests alone will not be treated as proof that the entire release is ready.