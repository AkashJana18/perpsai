import type { ApiErrorBody, ApiOperation, ApiRequest } from "@/types/market";

export async function apiCall<T>(
  op: ApiOperation,
  args: Record<string, string | number>,
): Promise<T> {
  const body: ApiRequest = { op, args };
  const res = await fetch("/api/coingecko", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as ApiErrorBody | null;
    throw new Error(data?.error ?? `api ${res.status}`);
  }
  return (await res.json()) as T;
}
