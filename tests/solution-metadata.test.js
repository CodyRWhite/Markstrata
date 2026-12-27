/**
 * .SYNOPSIS
 * What the app catalog and Teams show about this solution: real addresses, and
 * a category.
 *
 * .DESCRIPTION
 * Nobody working on the web part ever sees this. It is read by SharePoint when
 * the package is installed and by Teams when the app is synced, and it is what
 * an administrator and every user are shown: who made this, where its website
 * is, its privacy policy, its terms of use, and what kind of thing it is.
 *
 * It was wrong for a long time and nothing said so. All three addresses pointed
 * at the GitHub repository, which was private then and so a 404 for everybody in
 * a tenant, and the categories were empty, so the app arrived filed under
 * nothing.
 *
 * The category names are not free text. The SPFx schema holds the list, so the
 * list is read from the schema in the package rather than copied here, which
 * means a version of SPFx that changes it fails this instead of failing an
 * upload months later.
 *
 * .USAGE
 *   npm test                                   every test
 *   node --test tests/solution-metadata.test.js  this one
 *
 * .NOTES
 * Since:     0.0.18.1
 * Ships in:  nothing - it runs at test time only
 * Requires:  nothing else in this project
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const solution = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'config', 'package-solution.json'), 'utf8')
).solution;

/** The categories SPFx itself will accept, read out of its own schema. */
function allowedCategories() {
  const schema = path.join(
    ROOT, 'node_modules', '@microsoft', 'spfx-heft-plugins', 'lib-commonjs',
    'plugins', 'packageSolutionPlugin', 'package-solution.schema.json'
  );
  if (!fs.existsSync(schema)) { return undefined; }

  const parsed = JSON.parse(fs.readFileSync(schema, 'utf8'));
  const metadata = parsed.properties.solution.properties.metadata;
  return metadata.properties.categories.items.enum;
}

test('every address shown to a tenant is a real one', () => {
  const developer = solution.developer;

  ['websiteUrl', 'privacyUrl', 'termsOfUseUrl'].forEach((field) => {
    const url = developer[field];
    assert.ok(url, `${field} is empty`);
    assert.match(url, /^https:\/\//, `${field} is not https: ${url}`);

    /* The site is the address to give a tenant. The repository is where the
       code is, and is not a privacy policy or terms of use. */
    assert.ok(
      url.indexOf('github.com/CodyRWhite/Markstrata') === -1,
      `${field} points into the repository, not the site: ${url}`
    );
  });

  /* Three different things, so three different pages: an app whose privacy
     policy and terms of use are its home page has neither. */
  const distinct = new Set([
    developer.websiteUrl, developer.privacyUrl, developer.termsOfUseUrl
  ]);
  assert.equal(distinct.size, 3, 'two of the three addresses are the same page');

  assert.ok(developer.name, 'the developer has no name');
});

test('the pages those addresses name are built by the site', () => {
  /* The site is where they are published, so a renamed page would leave the
     package pointing at nothing. */
  const site = fs.readFileSync(path.join(ROOT, 'scripts', 'site.js'), 'utf8');

  [['privacyUrl', 'privacy'], ['termsOfUseUrl', 'terms']].forEach(([field, id]) => {
    assert.ok(
      solution.developer[field].endsWith(`/${id}/`),
      `${field} does not point at the ${id} page: ${solution.developer[field]}`
    );
    assert.ok(
      site.indexOf(`id: '${id}'`) !== -1,
      `the site does not build a ${id} page`
    );
  });
});

test('the solution is filed under something, and something real', () => {
  const categories = solution.metadata.categories;
  assert.ok(Array.isArray(categories) && categories.length > 0,
    'no categories, so the app arrives filed under nothing');
  assert.ok(categories.length <= 3, `${categories.length} categories; SPFx allows 3`);

  const allowed = allowedCategories();
  if (!allowed) {
    /* Only when the toolchain is not installed, which is not this test's
       business to insist on. */
    return;
  }
  const unknown = categories.filter((name) => allowed.indexOf(name) === -1);
  assert.deepEqual(unknown, [], 'SPFx will not accept these category names');
});

test('the documents name the SPFx version the build uses', () => {
  /* Both are written by hand, and both went on naming the previous version
     after the build had moved. */
  const version = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
    .dependencies['@microsoft/sp-webpart-base'];

  [['README.md', `badge/SPFx-${version}-`], ['CONTRIBUTING.md', `The build is SPFx ${version} `]]
    .forEach(([file, said]) => {
      const text = fs.readFileSync(path.join(ROOT, file), 'utf8');
      assert.ok(text.indexOf(said) !== -1, `${file} does not say "${said}"`);
    });
});

test('there is still a description for both places that show one', () => {
  assert.ok(solution.metadata.shortDescription.default, 'no short description');
  assert.ok(solution.metadata.longDescription.default, 'no long description');
});

test('the screenshots the app catalog is told to show are there to show', () => {
  const screenshots = solution.metadata.screenshotPaths;
  assert.ok(Array.isArray(screenshots) && screenshots.length > 0,
    'no screenshots, so the About page shows the app with nothing to look at');
  assert.ok(screenshots.length <= 5, `${screenshots.length} screenshots; SPFx allows 5`);

  /* SPFx resolves a relative screenshot path against the package directory,
     the same base it uses for iconPath, and a missing file fails the whole
     package rather than quietly shipping an empty <Screenshots> element. That
     failure only shows up at release time, so it is worth catching here. */
  screenshots.forEach((relative) => {
    assert.ok(
      relative.indexOf('://') === -1,
      `${relative} is an external URL; the site deploys from main, so a link `
      + 'to an unmerged image is a 404 in the app catalog'
    );
    const file = path.join(ROOT, 'sharepoint', relative);
    assert.ok(fs.existsSync(file), `the screenshot is missing: sharepoint/${relative}`);
  });
});

test('the app catalog is told which language this is in', () => {
  /* Without supportedLocales the store page reads "Supported languages are not
     specified", which is how this shipped until 0.0.18.3. Nothing in a build or
     in the workbench shows the row, so the only place the omission is visible
     is a tenant, months later. */
  const locales = solution.supportedLocales;
  assert.ok(Array.isArray(locales) && locales.length > 0,
    'no supportedLocales, so the store page says the language is unspecified');

  /* The packager copies each entry straight into the CultureName attribute of a
     SupportedLocale element, so a value SharePoint cannot parse as a culture is
     not caught until the package is uploaded. SPFx documents the form as LL-CC. */
  locales.forEach((locale) => {
    assert.match(
      locale, /^[a-z]{2}-[a-z]{2}$/i,
      `${locale} is not an LL-CC culture name`
    );
  });
});
