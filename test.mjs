import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("./styles.css", import.meta.url), "utf8");
const version = readFileSync(new URL("./VERSION", import.meta.url), "utf8").trim();
const changelog = readFileSync(new URL("./CHANGELOG.md", import.meta.url), "utf8");

assert.match(html, /<!doctype html>/i, "HTML5 doctype is required");
assert.match(html, /<html lang="en-GB">/, "Document language must be declared");
assert.match(html, /name="viewport"/, "Responsive viewport metadata is required");
assert.match(html, /class="skip-link" href="#main"/, "Keyboard skip link is required");
assert.match(html, /<main id="main"/, "Main landmark is required");
assert.match(html, /<h1 id="profile-title">Sion Buckler<\/h1>/, "One named page heading is required");
assert.match(html, /Photograph placeholder/, "Photograph placeholder must be explicit");
assert.match(html, /No final PDF published/, "CV placeholder must not imply a final PDF exists");
assert.match(html, /Drafts and original CV files are not published/, "Original CV privacy rule must be visible");
assert.match(html, /Profile site version <strong>0\.1\.0<\/strong>/, "Page version must be visible");
assert.doesNotMatch(html, /href="[^"]+\.pdf(?:[?#][^"]*)?"/i, "No PDF download may be offered before approval");
assert.doesNotMatch(html, /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i, "No email address may appear in the public placeholder");
assert.match(css, /@media \(max-width: 700px\)/, "A narrow-screen layout is required");
assert.match(css, /prefers-reduced-motion: reduce/, "Reduced-motion preference must be respected");
assert.match(css, /:focus/, "Visible keyboard focus styling is required");
assert.match(version, /^0\.1\.0$/, "Site version must be semantic version 0.1.0");
assert.match(changelog, /## \[0\.1\.0\]/, "Changelog must contain the current site version");

console.log("Profile publication checks passed.");
