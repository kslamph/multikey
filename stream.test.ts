import { test } from "node:test";
import assert from "node:assert/strict";
import { leaseAuthHeaders } from "./lease-auth.ts";

test("leased key replaces runtime Authorization regardless of casing", () => {
 const headers=leaseAuthHeaders({Authorization:"Bearer old",authorization:"Bearer old",AUTHORIZATION:"Bearer old","X-Api-Key":"old","x-session-id":"session"},"new",false);
 assert.deepEqual(headers,{"x-session-id":"session",authorization:"Bearer new"});
 assert.doesNotMatch(JSON.stringify(headers),/old/);
});
test("api-key auth replaces both stale auth headers", () => {
 assert.deepEqual(leaseAuthHeaders({Authorization:"Bearer old","x-api-key":"old",Other:"value"},"new",true),{Other:"value","x-api-key":"new"});
 assert.deepEqual(leaseAuthHeaders(undefined,"new",false),{authorization:"Bearer new"});
});
