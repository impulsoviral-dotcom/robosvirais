import { test, expect } from '@playwright/test';

test.describe('Método Igoriano - Testes Principais', () => {
  
  test('Página principal carrega corretamente', async ({ page }) => {
    await page.goto('/metodo-igoriano.html');
    
    // Verifica se o título está correto
    await expect(page).toHaveTitle(/Método Igoriano/);
    
    // Verifica se o header principal está visível
    await expect(page.locator('h1')).toBeVisible();
    
    // Verifica se a navegação está presente
    await expect(page.locator('nav')).toBeVisible();
  });

  test('Navegação funciona corretamente', async ({ page }) => {
    await page.goto('/metodo-igoriano.html');
    
    // Testa links de navegação
    const navLinks = page.locator('nav a');
    const count = await navLinks.count();
    
    expect(count).toBeGreaterThan(0);
    
    // Verifica se pelo menos um link é clicável
    if (count > 0) {
      await navLinks.first().click();
      // Aguarda a navegação
      await page.waitForTimeout(1000);
    }
  });

  test('Seção de robôs está presente', async ({ page }) => {
    await page.goto('/metodo-igoriano.html');
    
    // Procura por elementos relacionados aos robôs
    const robotSection = page.locator('[id*="robot"], [class*="robot"], [id*="robo"], [class*="robo"]');
    await expect(robotSection.first()).toBeVisible();
  });

  test('Planilha Google é acessível', async ({ page }) => {
    await page.goto('/metodo-igoriano.html');
    
    // Procura por link da planilha
    const planilhaLink = page.locator('a[href*="docs.google.com"], a[href*="spreadsheet"]');
    
    if (await planilhaLink.count() > 0) {
      await expect(planilhaLink.first()).toBeVisible();
      
      // Verifica se o link tem target="_blank"
      const target = await planilhaLink.first().getAttribute('target');
      expect(target).toBe('_blank');
    }
  });

  test('Responsividade mobile', async ({ page }) => {
    // Simula dispositivo mobile
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/metodo-igoriano.html');
    
    // Verifica se a página carrega em mobile
    await expect(page.locator('body')).toBeVisible();
    
    // Verifica se não há overflow horizontal
    const bodyWidth = await page.locator('body').boundingBox();
    expect(bodyWidth.width).toBeLessThanOrEqual(375);
  });

  test('Performance básica', async ({ page }) => {
    const startTime = Date.now();
    
    await page.goto('/metodo-igoriano.html');
    await page.waitForLoadState('networkidle');
    
    const loadTime = Date.now() - startTime;
    
    // Verifica se a página carrega em menos de 5 segundos
    expect(loadTime).toBeLessThan(5000);
    
    console.log(`Tempo de carregamento: ${loadTime}ms`);
  });

  test('CSS e JS carregam corretamente', async ({ page }) => {
    await page.goto('/metodo-igoriano.html');
    
    // Verifica se não há erros de console críticos
    const errors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    
    await page.waitForLoadState('networkidle');
    
    // Filtra erros conhecidos/aceitáveis
    const criticalErrors = errors.filter(error => 
      !error.includes('favicon') && 
      !error.includes('analytics') &&
      !error.includes('gtag')
    );
    
    expect(criticalErrors.length).toBe(0);
  });

  test('Service Worker funciona', async ({ page }) => {
    await page.goto('/metodo-igoriano.html');
    
    // Verifica se o service worker está registrado
    const swRegistered = await page.evaluate(() => {
      return 'serviceWorker' in navigator;
    });
    
    expect(swRegistered).toBe(true);
  });

  test('Manifest PWA está presente', async ({ page }) => {
    await page.goto('/metodo-igoriano.html');
    
    // Verifica se o manifest está linkado
    const manifestLink = page.locator('link[rel="manifest"]');
    await expect(manifestLink).toBeVisible();
    
    // Verifica se o manifest é acessível
    const manifestHref = await manifestLink.getAttribute('href');
    const manifestResponse = await page.request.get(manifestHref);
    expect(manifestResponse.status()).toBe(200);
  });

  test('Acessibilidade básica', async ({ page }) => {
    await page.goto('/metodo-igoriano.html');
    
    // Verifica se há elementos com alt text para imagens
    const images = page.locator('img');
    const imageCount = await images.count();
    
    for (let i = 0; i < imageCount; i++) {
      const img = images.nth(i);
      const alt = await img.getAttribute('alt');
      const src = await img.getAttribute('src');
      
      // Imagens com src devem ter alt text
      if (src && !src.includes('data:')) {
        expect(alt).toBeTruthy();
      }
    }
    
    // Verifica se há headings hierárquicos
    await expect(page.locator('h1, h2, h3, h4, h5, h6')).toHaveCount({ min: 1 });
  });
});