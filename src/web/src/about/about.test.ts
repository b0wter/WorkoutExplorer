// Static checks of the About page template (F-29 AB-1, AB-2, AB-7; AC 1 to 3, AC 7, AC 8): CSS,
// the head script and the static entry (F-54 LG-5), the generic page's metas, same-origin resources, the markers of the server contract
// (src/server/internal/about/about.go), and the facts the acceptance criteria name word for word.
import { describe, expect, it } from 'vitest';
import { readWebFile } from '../../test-support/source.mjs';

const html = readWebFile('about.html');
const count = (s: string) => html.split(s).length - 1;

describe('About page', () => {
  it('has no script but the head script and the static entry, no inline style, no handler', () => {
    expect([...html.matchAll(/<script[^>]*>/gi)].map((m) => m[0])).toEqual(['<script>', '<script type="module" src="/src/static/main.ts">']);
    expect(html).not.toMatch(/<style[\s>]/i);
    expect(html).not.toMatch(/\sstyle\s*=/i);
    expect(html).not.toMatch(/\son[a-z]+\s*=/i);
    expect(html).not.toMatch(/\{\{/);
  });

  it('carries the metas', () => {
    expect(html).toContain('<meta name="color-scheme" content="light dark"');
    expect(html).toContain('<meta name="referrer" content="no-referrer"');
    expect(html).toContain('<meta name="robots" content="noindex, nofollow, noarchive"');
  });

  it('loads only same-origin resources and links to / and itself (AB-7)', () => {
    const loaded = [...html.matchAll(/<(?:link|script|img)[^>]*(?:href|src)="([^"]*)"/g)].map((m) => m[1]);
    expect(loaded).toEqual(['/src/static/main.ts', '/src/about/about.css']);
    const footer = html.slice(html.indexOf('<footer>'));
    expect([...footer.matchAll(/href="([^"]*)"/g)].map((m) => m[1])).toEqual(['/', '/about']);
  });

  it('has each server marker exactly once, the version at least once', () => {
    for (const m of ['<!--wx:attributions-->', '<!--wx:operator-->', '<!--wx:pushover-->', '<!--/wx:pushover-->', '<!--wx:ntfy-->', '<!--/wx:ntfy-->', '<!--wx:callback-->', '<!--/wx:callback-->', '<!--wx:notify-host-->', '<!--wx:shortcut-->', '<!--/wx:shortcut-->', '<!--wx:updates-->', '<!--/wx:updates-->']) {
      expect(count(m), m).toBe(1);
    }
    expect(count('<!--wx:version-->')).toBeGreaterThan(0);
    expect(html.indexOf('<!--wx:pushover-->')).toBeLessThan(html.indexOf('<!--/wx:pushover-->'));
    // F-34: the Shortcut link is filled only inside its block.
    const sc = html.slice(html.indexOf('<!--wx:shortcut-->'), html.indexOf('<!--/wx:shortcut-->'));
    expect(sc).toMatch(/<h2 id="shortcut" data-t="\w+">Upload from your iPhone<\/h2>/); // F-63: the upload hint's "More" target
    expect(sc).toContain("The link opens Apple's iCloud site, which then sees your IP address."); // F-63
    expect(sc).toContain('<a href="<!--wx:shortcut-url-->" data-p="link"><!--wx:shortcut-url--></a>');
    expect(count('<!--wx:shortcut-url-->')).toBe(2);
    // F-52 PT-9a (OQ-216): the update sentence only inside its block.
    const up = html.slice(html.indexOf('<!--wx:updates-->'), html.indexOf('<!--/wx:updates-->'));
    expect(up).toContain('This server downloads software updates from GitHub; no workout or visitor data is sent.');
    expect(count('software updates from GitHub')).toBe(1);
  });

  it('states the facts of AC 2 and AC 3', () => {
    const text = html.replace(/\s+/g, ' ');
    for (const fact of [
      'Workouts are not archived: after an app update, a damaged file may show less than before or be removed.',
      'The FIT file as it was uploaded',
      'The workout data built from it',
      'The settings:',
      'Reports from viewers',
      'choice of units, the x axis and the size of the charts, the split between map and content',
      'the theme, the map layer (Map, Night map or Satellite) and the interface language', // F-54, F-61 INF-1
      'loads satellite imagery from Esri (server.arcgisonline.com), a US company', // F-61 SL-9
      'not in a cookie, is never sent to the server (of the language, the server only sees which language file your browser loads)',
      'My workouts</a>: for each workout uploaded or edited in this browser, its title, sport, date, status, expiry and edit link', // F-53 AC 58
      'They see your IP address',
      '7 days by default',
      'up to 30 days from upload',
      'The app makes no backup copies.',
      'Device and sensor serial numbers and ANT+ IDs',
      "the recording device's model or manufacturer and the types of sensors used, never their serial numbers or IDs", // F-43 INF-1
      'The user profile (name, gender, age, height, weight, heart-rate settings)',
      'Saved locations',
      "Segment leaderboard entries, the segment leaders' activity IDs and segment account keys",
      'Raw ANT radio messages and dive buoy sonar messages',
      "Names of other people (other divers in a dive buoy's list, opponents)",
      'gets a preview image that shows the route on an OpenFreeMap map', // F-36 MC-10, SH-12
      'This server never contacts OpenFreeMap.',
      'trimmed start and end, the max heart rate and threshold power for the zones if the holder of the edit link enters them', // F-47, F-49
      'Zone messages recorded with the workout are kept in the stored FIT file. They can hold the max heart rate, resting heart rate and threshold power set on the device. The resting heart rate is never read or shown.',
      'A trimmed start or end of the workout is removed from the public data, not just hidden on screen.',
      'A workout page with zones shows the zone limits and the max heart rate or threshold power they are based on',
    ]) {
      expect(text, fact).toContain(fact);
    }
  });

  it('F-57 OQ-271: one sentence on the GPX download, next to the hiding one (INF-1)', () => {
    const hide = '<li data-t="ab_aHiddenStart">A hidden start or end of the route is removed from the public data, not just hidden on screen.</li>';
    const gpx = '<li data-t="ab_viewersOfA">Viewers of a published workout can download its visible route as a GPX file (not for multisport workouts or workouts without a route): the track and its public pins, without times, heart rate or any other data.</li>';
    expect(count(gpx)).toBe(1);
    expect(html).toContain(hide + '\n        ' + gpx);
  });

  it('follows the system light or dark setting with CSS only (DS-4)', () => {
    expect(readWebFile('src/about/about.css')).toContain("@import '../theme/plain.css';");
  });
});
