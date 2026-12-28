/*
 * ESLint configuration.
 *
 * Two rule sets, both somebody else's: Microsoft's SPFx profile, and the
 * recommended sets of ESLint and typescript-eslint. The profile alone leaves
 * out rules this project has always been held to, so the recommended sets come
 * after it and have the last word. This file adds the few things this project
 * decides for itself.
 */
const js = require('@eslint/js');
const spfxProfile = require('@microsoft/eslint-config-spfx/lib/flat-profiles/default');
const tseslint = require('@typescript-eslint/eslint-plugin');

const source = ['src/**/*.ts'];

module.exports = [
  ...spfxProfile,
  {
    // The profile skips declaration files. Ours are written by hand, so they
    // are linted like the rest of the source.
    ignores: ['!src/**/*.d.ts', 'demo/', 'harness/', 'lib/', 'lib-commonjs/', 'dist/', 'temp/', '**/*.js']
  },
  ...[js.configs.recommended, ...tseslint.configs['flat/recommended']].map((config) => ({
    ...config,
    files: source
  })),
  {
    files: source,
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: __dirname,
        project: './tsconfig.json'
      }
    },
    linterOptions: {
      reportUnusedDisableDirectives: 'off'
    },
    rules: {
      // House style this project follows: undefined for "no value", with
      // null reserved for describing APIs that genuinely return it.
      '@rushstack/no-new-null': 'warn',

      // ESLint 9 took these three out of its recommended set.
      'no-extra-semi': 'error',
      'no-inner-declarations': ['error', 'functions', { blockScopedFunctions: 'disallow' }],
      'no-mixed-spaces-and-tabs': 'error',

      // The profile and ESLint 9 are looser here than this project has been.
      '@typescript-eslint/no-unused-vars': ['error', { vars: 'all', args: 'after-used' }],
      'no-constant-condition': ['error', { checkLoops: 'all' }],

      // On in the profile, but at odds with how the source is written: `void`
      // marks a promise nobody waits for, and the few patterns built at run
      // time are built from fixed parts.
      'no-void': 'off',
      '@rushstack/security/no-unsafe-regexp': 'off'
    }
  },
  {
    // Declaration files are types only; a few of the source rules make no
    // sense there.
    files: ['src/**/*.d.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off'
    }
  }
];
