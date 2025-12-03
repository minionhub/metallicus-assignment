import { APYResponse, TVLResponse } from "../types";

const Base_URL = "https://identity.api.prod.metalx.com/v1/loan/stats";

export async function fetchTVLData(
  tokenSymbol: string = "XUSDC",
  days: number = 7
): Promise<TVLResponse> {
  const response = await fetch(
    `${Base_URL}/tvl?token_symbol=${tokenSymbol}&days=${days}`,
    { cache: "no-store" }
  );
  if (!response.ok) {
    throw new Error(`Failed to fetch TVL data: ${response.statusText}`);
  }

  return response.json();
};

export async function fetchAPYData(
  tokenSymbol: string = "XUSDC",
  days: number = 7
): Promise<APYResponse> {
  const response = await fetch(
    `${Base_URL}/apy?token_symbol=${tokenSymbol}&days=${days}`,
    { cache: "no-store" }
  );
  if (!response.ok) {
    throw new Error(`Failed to fetch APY data: ${response.statusText}`);
  }

  return response.json();
}