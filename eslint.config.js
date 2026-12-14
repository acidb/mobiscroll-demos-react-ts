import js from '@eslint/js';
import importPlugin from 'eslint-plugin-import-x';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default [
  { ignores: ['dist/', '**/*.{js,mjs,cjs}'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
    },
    settings: { react: { version: '19.2.14' } },
    plugins: { import: importPlugin, 'react-refresh': reactRefresh },
    rules: {
      'arrow-body-style': ['warn', 'as-needed'],
      'capitalized-comments': [
        'warn',
        'always',
        { ignoreConsecutiveComments: true, ignorePattern: 'drag,?$|themeJs,?$|localeJs,?$|localeImport' },
      ],
      'import/order': ['warn', { alphabetize: { order: 'asc', caseInsensitive: true } }],
      'no-var': 'warn',
      'one-var': ['warn', 'never'],
      'prefer-arrow-callback': 'warn',
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      'sort-imports': ['warn', { ignoreCase: true, ignoreDeclarationSort: true }],
    },
  },
];
