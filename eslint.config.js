const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  {
    files: ['server/**/*.js', 'tests/**/*.js', 'eslint.config.js'],
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
    rules: js.configs.recommended.rules,
  },
  {
    files: ['frontend/js/**/*.js'],
    languageOptions: {
      sourceType: 'script',
      globals: { ...globals.browser },
    },
    rules: js.configs.recommended.rules,
  },
];
