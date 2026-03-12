import { API } from "../config";

const BASE = API.dummyJsonBaseUrl;

async function requestJson<T>(input: RequestInfo | URL, init?: RequestInit): Promise<T> {
  const res = await fetch(input, init);
  const text = await res.text();
  const data = text ? (JSON.parse(text) as unknown) : null;
  if (!res.ok) {
    const message =
      typeof data === 'object' &&
      data !== null &&
      'message' in data &&
      typeof (data as Record<string, unknown>).message === 'string'
        ? String((data as Record<string, unknown>).message)
        : `HTTP ${res.status}`;
    throw new Error(message);
  }
  return data as T;
}

export type DummyLoginResponse = {
  accessToken: string
  refreshToken: string
  id: number
  username: string
  email: string
  firstName: string
  lastName: string
  gender: string
  image: string
}

export async function dummyLogin(args: { username: string; password: string }): Promise<DummyLoginResponse> {
  return requestJson<DummyLoginResponse>(`${BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(args),
  })
}

export type DummyProduct = {
  id: number
  title: string
  category: string
  price: number
  rating: number
  stock: number
  brand?: string
  sku?: string
  thumbnail: string
}

export type DummyProductsResponse = {
  products: DummyProduct[]
  total: number
  skip: number
  limit: number
}

export async function dummyProducts(args: { limit: number; skip: number; q?: string }): Promise<DummyProductsResponse> {
  const url = new URL(args.q ? `${BASE}/products/search` : `${BASE}/products`);
  url.searchParams.set("limit", String(args.limit));
  url.searchParams.set("skip", String(args.skip));
  if (args.q) url.searchParams.set("q", args.q);
  return requestJson<DummyProductsResponse>(url)
}
