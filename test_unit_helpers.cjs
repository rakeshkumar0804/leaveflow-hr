const assert = require("node:assert/strict");
const server = require("./backend/server.cjs");
const db = require("./backend/database.cjs");

// parseCookies: first value wins, malformed encodings are kept verbatim.
assert.deepEqual(server.parseCookies(""), {});
assert.deepEqual(server.parseCookies(undefined), {});
assert.deepEqual(server.parseCookies("a=1; b=hello%20world; a=2; stray"), {
  a: "1",
  b: "hello world",
});
assert.deepEqual(server.parseCookies("bad=%E0%A4%A"), { bad: "%E0%A4%A" });
assert.deepEqual(server.parseCookies("=orphan; ok=1"), { ok: "1" });

// getClientIp: first forwarded hop wins, socket address is the fallback.
assert.equal(
  server.getClientIp({ headers: { "x-forwarded-for": "203.0.113.7, 10.0.0.1" }, socket: {} }),
  "203.0.113.7"
);
assert.equal(
  server.getClientIp({ headers: {}, socket: { remoteAddress: "198.51.100.2" } }),
  "198.51.100.2"
);
assert.equal(server.getClientIp({ headers: {}, socket: {} }), "127.0.0.1");

// publicUser never leaks credential or internal fields.
const pub = server.publicUser({
  id: 7,
  employee_code: "EMP007",
  name: "Test User",
  email: "test@example.test",
  role: "employee",
  department: "Engineering",
  designation: "Engineer",
  password_hash: "secret-hash",
  manager_id: 3,
});
assert.deepEqual(Object.keys(pub).sort(), [
  "department", "designation", "email", "employeeCode", "id", "name", "role",
]);

// calculateDays: inclusive calendar days, invalid/reversed ranges are 0.
assert.equal(db.calculateDays("2026-01-05", "2026-01-05"), 1);
assert.equal(db.calculateDays("2024-02-28", "2024-03-01"), 3); // leap year
assert.equal(db.calculateDays("2025-02-28", "2025-03-01"), 2);
assert.equal(db.calculateDays("2026-01-10", "2026-01-05"), 0);
assert.equal(db.calculateDays("2026-02-30", "2026-03-02"), 0);
assert.equal(db.calculateDays("not-a-date", "2026-03-02"), 0);
assert.equal(db.calculateDays(null, "2026-03-02"), 0);

// hashToken is deterministic and does not contain the raw token.
const hashed = db.hashToken("session-token-value");
assert.equal(hashed, db.hashToken("session-token-value"));
assert.match(hashed, /^[0-9a-f]{64}$/);
assert.ok(!hashed.includes("session-token-value"));

console.log("unit helper tests passed");
