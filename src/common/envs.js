// @ts-check

/**
 * Hardcoded list of allowed usernames.
 * If non-empty, only these usernames can use the service.
 * If empty, all usernames are allowed (subject to other checks).
 */
const allowedUsernames = ["fjobeir"];

const whitelist = process.env.WHITELIST
  ? process.env.WHITELIST.split(",")
  : undefined;

const gistWhitelist = process.env.GIST_WHITELIST
  ? process.env.GIST_WHITELIST.split(",")
  : undefined;

const excludeRepositories = process.env.EXCLUDE_REPO
  ? process.env.EXCLUDE_REPO.split(",")
  : [];

/**
 * Username used in tests.
 * Falls back to: TEST_USERNAME env var → first allowed username → "anuraghazra".
 */
const testUsername =
  process.env.TEST_USERNAME || allowedUsernames[0] || "anuraghazra";

export {
  allowedUsernames,
  testUsername,
  whitelist,
  gistWhitelist,
  excludeRepositories,
};
