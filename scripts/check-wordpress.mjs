// Run with Node 18+ against a public staging copy. GET requests only.
import assert from "node:assert/strict";

const source = "https://kuchnianaobcasach.netart.com";
const target = (process.argv[2] || "").replace(/\/+$/, "");
const origin = "https://kuchnianaobcasach.com.pl";
assert(/^https:\/\/[^?#]+$/.test(target), "Provide the HTTPS WordPress base URL");
assert.notEqual(new URL(target).origin, source, "Use a separate staging host");

async function read(base, endpoint, page, fields) {
  const url = new URL(base + "/wp-json/wp/v2/" + endpoint);
  url.search = new URLSearchParams({
    per_page: 100, page, orderby: "id", order: "asc", _fields: fields
  });
  const response = await fetch(url, {
    headers: { Origin: origin }, redirect: "error", signal: AbortSignal.timeout(30000)
  });
  assert(response.ok, url + " HTTP " + response.status);
  const allow = response.headers.get("access-control-allow-origin");
  assert([origin, "*"].includes(allow), url + " CORS");
  const exposed = (response.headers.get("access-control-expose-headers") || "")
    .toLowerCase().split(/,\s*/);
  assert(exposed.includes("x-wp-total") || exposed.includes("*"), url + " CORS total");
  const total = response.headers.get("x-wp-total");
  assert(/^\d+$/.test(total), url + " missing total");
  const items = await response.json();
  assert(Array.isArray(items), url + " expected array");
  return { total: Number(total), items };
}

for (const [endpoint, fields] of Object.entries({
  posts: "id,slug,title,content,date,sticky,categories,tags",
  media: "id,slug,post,source_url,media_details.sizes",
  categories: "id,slug,name,parent",
  tags: "id,slug,name",
  comments: "id,post,parent,content"
})) {
  const seen = new Set();
  let total;
  // WordPress can omit attachments belonging to unpublished posts from
  // a page even though X-WP-Total includes them.
  for (let page = 1; page === 1 || (page - 1) * 100 < total; page++) {
    const [before, after] = await Promise.all(
      [source, target].map(base => read(base, endpoint, page, fields))
    );
    total = total ?? before.total;
    assert.equal(before.total, total, endpoint + " changed during check");
    assert.equal(after.total, total, endpoint + " total");
    assert.equal(after.items.length, before.items.length, endpoint + " page " + page);
    assert(before.items.length || !total, endpoint + " unexpected empty page");
    for (const [index, item] of before.items.entries()) {
      const label = endpoint + " ID " + item.id;
      assert(item.id && !seen.has(item.id), label + " duplicate or missing ID");
      seen.add(item.id);
      const copy = after.items[index];
      const json = JSON.stringify(copy);
      assert(!/kuchnianaobcasach\.(netart\.com|atthost24\.pl)/i.test(json), label + " old host");
      const expected = JSON.parse(JSON.stringify(item).replaceAll(source, target));
      assert.deepEqual(copy, expected, label + " differs");
    }
  }
  if (endpoint === "media" && seen.size < total) {
    console.warn("Media omitted from both public APIs:", total - seen.size);
  } else {
    assert.equal(seen.size, total);
  }
  console.log(endpoint, seen.size, "OK");
}
