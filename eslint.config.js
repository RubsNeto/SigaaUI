// Regras de correção apenas (sem regras de estilo): o código existente mantém sua formatação.
import js from '@eslint/js';
import globals from 'globals';

export default [
    { ignores: ['node_modules/', 'dist/', 'test-results/', 'playwright-report/', 'site/assets/'] },
    js.configs.recommended,
    {
        files: ['extension/**/*.js'],
        languageOptions: { ecmaVersion: 2022, sourceType: 'script', globals: { ...globals.browser } },
        rules: {
            'no-unused-vars': ['error', { args: 'none', caughtErrors: 'none' }],
            'no-empty': ['error', { allowEmptyCatch: true }],
            'no-eval': 'error',
            'no-implied-eval': 'error',
            'no-new-func': 'error',
            'no-script-url': 'error',
        },
    },
    {
        files: ['test/**/*.js', 'scripts/**/*.mjs', 'scripts/**/*.js', '*.config.js'],
        languageOptions: { ecmaVersion: 2024, sourceType: 'module', globals: { ...globals.node, ...globals.browser } },
    },
    {
        files: ['site/**/*.js'],
        languageOptions: { ecmaVersion: 2022, sourceType: 'script', globals: { ...globals.browser } },
    },
];
