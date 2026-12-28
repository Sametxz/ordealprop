import type { Network } from "@ordealprop/sdk";

/** What the network says of a transaction. NOT_FOUND: none of its servers has it. */
export type TxStatus = "SUCCESS" | "FAILED" | "NOT_FOUND" | "unreadable";

/**
 * How a transaction ended: from the RPC, which forgets after about a week,
 * then from Horizon, which keeps the whole ledger.
 */
export async function txStatus(network: Pick<Network, "horizonUrl">, hash: string, rpc: () => Promise<string>, read: typeof fetch = fetch): Promise<TxStatus> {
  const recent = await rpc().catch(() => "unreadable");
  if (recent === "SUCCESS" || recent === "FAILED") return recent;
  const rest = recent === "NOT_FOUND" ? "NOT_FOUND" : "unreadable";
  if (!network.horizonUrl) return rest;
  try {
    const res = await read(`${network.horizonUrl}/transactions/${hash}`, { signal: AbortSignal.timeout(10_000) });
    if (res.status === 404) return rest;
    if (!res.ok) return "unreadable";
    const { successful } = (await res.json()) as { successful?: unknown };
    return typeof successful === "boolean" ? (successful ? "SUCCESS" : "FAILED") : "unreadable";
  } catch {
    return "unreadable";
  }
}
