import { defineConfig } from '@playwright/test';

// Os testes carregam a extensão de verdade no Chromium (contexto persistente)
// e servem fixtures sintéticas nas URLs do SIGAA via interceptação de rede:
// nenhuma requisição chega a um SIGAA real.
export default defineConfig({
    testDir: 'test/e2e',
    timeout: 30_000,
    fullyParallel: false,
    workers: 1,
    reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
    use: { trace: 'retain-on-failure' },
});
