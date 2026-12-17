// Generated discovery XML: test URL locs/entry IDs, not repeated links in entry text.
export function reviewEntrySlugs(xml, escapedPrefix, record, identity) {
  const records = xml.matchAll(new RegExp('<' + record + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + record + '>', 'g'));
  const ids = new RegExp('<' + identity + '(?:\\s[^>]*)?>([^<]*)</' + identity + '>', 'g');
  return [...records].flatMap(([, block]) => [...block.matchAll(ids)]
    .map(([, url]) => url.trim())
    .filter((url) => url.startsWith(escapedPrefix))
    .map((url) => url.slice(escapedPrefix.length))
    .filter((slug) => slug))
    .sort();
}
