import { test, expect } from '@playwright/test';

test.describe('Testes Visuais e UI', () => {
  
  test('Screenshot da página principal', async ({ page }) => {
    await page.goto('/metodo-igoriano.html');
    await page.waitForLoadState('networkidle');
    
    // Aguarda animações terminarem
    await page.waitForTimeout(2000);
    
    // Tira screenshot da página completa
    await expect(page).toHaveScreenshot('homepage-full.png', {
      fullPage: true,
      threshold: 0.3 // 30% de diferença permitida
    });
  });

  test('Screenshot do header', async ({ page }) => {
    await page.goto('/metodo-igoriano.html');
    await page.waitForLoadState('networkidle');
    
    // Screenshot apenas do header
    const header = page.locator('header, nav, .header, .navbar').first();
    if (await header.count() > 0) {
      await expect(header).toHaveScreenshot('header.png');
    }
  });

  test('Screenshot da seção de robôs', async ({ page }) => {
    await page.goto('/metodo-igoriano.html');
    await page.waitForLoadState('networkidle');
    
    // Procura seção de robôs
    const robotSection = page.locator('[id*="robot"], [class*="robot"], [id*="robo"], [class*="robo"]').first();
    
    if (await robotSection.count() > 0) {
      await expect(robotSection).toHaveScreenshot('robots-section.png');
    }
  });

  test('Screenshot mobile', async ({ page }) => {
    // Configura viewport mobile
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/metodo-igoriano.html');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    await expect(page).toHaveScreenshot('homepage-mobile.png', {
      fullPage: true,
      threshold: 0.3
    });
  });

  test('Screenshot tablet', async ({ page }) => {
    // Configura viewport tablet
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/metodo-igoriano.html');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    
    await expect(page).toHaveScreenshot('homepage-tablet.png', {
      fullPage: true,
      threshold: 0.3
    });
  });

  test('Teste de hover effects', async ({ page }) => {
    await page.goto('/metodo-igoriano.html');
    await page.waitForLoadState('networkidle');
    
    // Procura por botões ou links
    const buttons = page.locator('button, .btn, a[class*="button"]');
    const buttonCount = await buttons.count();
    
    if (buttonCount > 0) {
      const firstButton = buttons.first();
      
      // Screenshot antes do hover
      await expect(firstButton).toHaveScreenshot('button-normal.png');
      
      // Hover e screenshot
      await firstButton.hover();
      await page.waitForTimeout(500);
      await expect(firstButton).toHaveScreenshot('button-hover.png');
    }
  });

  test('Teste de animações', async ({ page }) => {
    await page.goto('/metodo-igoriano.html');
    
    // Aguarda carregamento inicial
    await page.waitForLoadState('networkidle');
    
    // Procura elementos com animação
    const animatedElements = page.locator('[class*="animate"], [class*="fade"], [class*="slide"]');
    const count = await animatedElements.count();
    
    if (count > 0) {
      // Screenshot inicial
      await expect(page).toHaveScreenshot('animations-start.png');
      
      // Aguarda animações
      await page.waitForTimeout(3000);
      
      // Screenshot após animações
      await expect(page).toHaveScreenshot('animations-end.png');
    }
  });

  test('Teste de scroll', async ({ page }) => {
    await page.goto('/metodo-igoriano.html');
    await page.waitForLoadState('networkidle');
    
    // Screenshot do topo
    await expect(page).toHaveScreenshot('scroll-top.png');
    
    // Scroll para o meio
    await page.evaluate(() => window.scrollTo(0, window.innerHeight));
    await page.waitForTimeout(1000);
    await expect(page).toHaveScreenshot('scroll-middle.png');
    
    // Scroll para o final
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(1000);
    await expect(page).toHaveScreenshot('scroll-bottom.png');
  });

  test('Teste de formulários (se existirem)', async ({ page }) => {
    await page.goto('/metodo-igoriano.html');
    await page.waitForLoadState('networkidle');
    
    // Procura por formulários
    const forms = page.locator('form');
    const formCount = await forms.count();
    
    if (formCount > 0) {
      const form = forms.first();
      await expect(form).toHaveScreenshot('form.png');
      
      // Testa campos de input
      const inputs = form.locator('input, textarea, select');
      const inputCount = await inputs.count();
      
      if (inputCount > 0) {
        const firstInput = inputs.first();
        await firstInput.focus();
        await expect(form).toHaveScreenshot('form-focused.png');
      }
    }
  });

  test('Teste de dark mode (se existir)', async ({ page }) => {
    await page.goto('/metodo-igoriano.html');
    await page.waitForLoadState('networkidle');
    
    // Procura por toggle de dark mode
    const darkModeToggle = page.locator('[class*="dark"], [class*="theme"], button[class*="mode"]');
    
    if (await darkModeToggle.count() > 0) {
      // Screenshot modo normal
      await expect(page).toHaveScreenshot('light-mode.png');
      
      // Ativa dark mode
      await darkModeToggle.first().click();
      await page.waitForTimeout(1000);
      
      // Screenshot dark mode
      await expect(page).toHaveScreenshot('dark-mode.png');
    }
  });

  test('Teste de modais (se existirem)', async ({ page }) => {
    await page.goto('/metodo-igoriano.html');
    await page.waitForLoadState('networkidle');
    
    // Procura por triggers de modal
    const modalTriggers = page.locator('[data-modal], [class*="modal"], button[class*="popup"]');
    
    if (await modalTriggers.count() > 0) {
      // Clica no primeiro trigger
      await modalTriggers.first().click();
      await page.waitForTimeout(1000);
      
      // Procura pelo modal aberto
      const modal = page.locator('.modal, [role="dialog"], .popup').first();
      
      if (await modal.isVisible()) {
        await expect(modal).toHaveScreenshot('modal.png');
      }
    }
  });
});