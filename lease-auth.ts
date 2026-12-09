/** Runtime-resolved auth headers belong to the original key, not this lease.
 * Remove case-insensitively before setting the selected key's credentials.
 */
export function leaseAuthHeaders(headers: Record<string, string> | undefined, apiKey: string, apiKeyAuth: boolean): Record<string, string> {
 const result = Object.fromEntries(Object.entries(headers ?? {}).filter(([name]) =>
  !["authorization", "x-api-key"].includes(name.toLowerCase())));
 if (apiKeyAuth) result["x-api-key"] = apiKey;
 else result.authorization = `Bearer ${apiKey}`;
 return result;
}
