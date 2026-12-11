import { test, expect } from "@playwright/test";

interface Product {
  id: string;
  name: string;
  price: number;
  is_rental: boolean;
  category?: {
    id: string;
  } | null;
}

interface ProductsResponse {
  data: Product[];
  total?: number;
}

test("TS-12 - Combine search, category and price filters", async ({
  request,
}) => {
  const apiBaseUrl = process.env.TOOLSHOP_API_URL?.replace(/\/+$/, "");

  if (!apiBaseUrl) {
    throw new Error(
      "TOOLSHOP_API_URL is not configured. Check your local .env or GitHub Actions variables.",
    );
  }

  const catalogueResponse = await request.get(`${apiBaseUrl}/products`);

  expect(catalogueResponse.status()).toBe(200);

  const catalogue = (await catalogueResponse.json()) as ProductsResponse;

  const seedProduct = catalogue.data.find(
    (product) =>
      product.category?.id &&
      typeof product.price === "number" &&
      product.is_rental === false &&
      product.name.trim().length > 0,
  );

  expect(seedProduct).toBeTruthy();

  if (!seedProduct) {
    throw new Error("No suitable product found in the catalogue");
  }

  const searchTerm = seedProduct.name.trim().split(/\s+/)[0].toLowerCase();
  const minPrice = seedProduct.price;
  const maxPrice = seedProduct.price;
  const categoryId = seedProduct.category!.id;

  const response = await request.fetch(`${apiBaseUrl}/products`, {
    method: "QUERY",
    headers: {
      Accept: "application/json",
    },
    data: {
      page: "0",
      q: searchTerm,
      between: `price,${minPrice},${maxPrice}`,
      is_rental: "false",
      by_category: categoryId,
    },
  });

  expect(response.status()).toBe(200);

  const result = (await response.json()) as ProductsResponse;

  expect(Array.isArray(result.data)).toBeTruthy();
  expect(result.data.length).toBeGreaterThan(0);

  for (const product of result.data) {
    expect(product.name.toLowerCase()).toContain(searchTerm);
    expect(product.category?.id).toBe(categoryId);
    expect(product.price).toBeGreaterThanOrEqual(minPrice);
    expect(product.price).toBeLessThanOrEqual(maxPrice);
  }

  expect(
    result.data.some((product) => product.id === seedProduct.id),
  ).toBeTruthy();
});
