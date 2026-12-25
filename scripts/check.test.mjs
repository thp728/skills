import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";

const repo = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const temps = [];
after(() => temps.forEach((dir) => rmSync(dir, { recursive: true, force: true })));

// The official Agent Skills validator, pinned. Change the version on purpose, never float it.
const VALIDATOR = ["--from", "skills-ref==0.1.1", "agentskills", "validate"];

function validate(skillDir) {
  try {
    return { ok: true, out: execFileSync("uvx", [...VALIDATOR, skillDir], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }) };
  } catch (error) {
    if (error.code === "ENOENT") assert.fail("uvx not found: install uv (https://docs.astral.sh/uv/) to run the Agent Skills validator");
    return { ok: false, out: `${error.stdout}${error.stderr}` };
  }
}

// Every folder directly under skills/ is a skill, so a folder without SKILL.md fails.
function skillFolders() {
  const root = join(repo, "skills");
  if (!existsSync(root)) return [];
  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
    .map((entry) => join(root, entry.name));
}

test("the official validator accepts every skill folder", () => {
  const rejected = skillFolders()
    .map((dir) => ({ dir, ...validate(dir) }))
    .filter((result) => !(result.ok && /Valid skill/.test(result.out)))
    .map((result) => `${relative(repo, result.dir)}:\n${result.out}`);
  assert.deepEqual(rejected, []);
});

// With zero skills the test above never calls the validator. These two prove the pin installs and
// runs, and that its output still reads the way the test above expects.
function fixture(name) {
  const dir = mkdtempSync(join(tmpdir(), "skills-validate-"));
  temps.push(dir);
  const skill = join(dir, "fixture");
  mkdirSync(skill);
  writeFileSync(join(skill, "SKILL.md"), `---\nname: ${name}\ndescription: A fixture for the validator test.\n---\n\n# Fixture\n`);
  return skill;
}

test("the official validator accepts a minimal skill", () => {
  const result = validate(fixture("fixture"));
  assert.ok(result.ok && /Valid skill/.test(result.out), `validator rejected the minimal skill:\n${result.out}`);
});

test("the official validator rejects a bad skill name", () => {
  const result = validate(fixture("Fix--Ture"));
  assert.equal(result.ok, false);
  assert.match(result.out, /name|hyphen|lowercase/i,
    `expected a skill-name rejection, not a validator infrastructure failure: ${result.out}`);
});
