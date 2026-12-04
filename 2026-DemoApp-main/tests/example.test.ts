/** @jest-environment node */

import { test, expect } from "@jest/globals";

test("Checking if the Product Page Exists", async () => {
  const response = await fetch("http://localhost:3000/productListPage");

  expect(response.status).toBe(200);
});

test("Checking if the page contains Products heading", async () => {
  const response = await fetch("http://localhost:3000/productListPage");
  const html = await response.text();

  expect(response.status).toBe(200);
  expect(html).toMatch(/Products/i);
});

test("Checking if the page returns HTML", async () => {
  const response = await fetch("http://localhost:3000/productListPage");

  expect(response.headers.get("content-type")).toContain("text/html");
});

test("Checking if the page is not empty", async () => {
  const response = await fetch("http://localhost:3000/productListPage");
  const html = await response.text();

  expect(html.length).toBeGreaterThan(0);
});

test("Checking if products can be retrieved from the database", async () => {
  const response = await fetch("http://localhost:3000/api/getAll");
  const data = await response.json();

  expect(response.status).toBe(200);
  expect(Array.isArray(data)).toBe(true);
});

test("Checking if the database contains products", async () => {
  const response = await fetch("http://localhost:3000/api/getAll");
  const data = await response.json();

  expect(response.status).toBe(200);
  expect(data.length).toBeGreaterThan(0);
});

test("Checking if the Add Product Page Exists", async () => {
  const response = await fetch("http://localhost:3000/addProductPage");

  expect(response.status).toBe(200);
});

test("Checking if the Add Product Page returns HTML", async () => {
  const response = await fetch("http://localhost:3000/addProductPage");

  expect(response.headers.get("content-type")).toContain("text/html");
});

test("Checking if the Add Product Page is not empty", async () => {
  const response = await fetch("http://localhost:3000/addProductPage");
  const html = await response.text();

  expect(html.length).toBeGreaterThan(0);
});