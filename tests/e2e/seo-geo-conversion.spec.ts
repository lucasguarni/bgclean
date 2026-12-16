import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("BGClean SEO, GEO, Accessibility & Conversion E2E", () => {
  test("Home renders SSR with single H1, valid JSON-LD, interactive controls and zero axe violations", async ({
    page,
  }) => {
    await page.goto("/");

    const h1s = page.locator("h1");
    await expect(h1s).toHaveCount(1);
    await expect(h1s.first()).toContainText("São José do Rio Preto");

    // Regression test: Lighthouse requires meta[name="description"] inside <head>
    const metaDescription = await page
      .locator('head meta[name="description"]')
      .getAttribute("content");
    expect(metaDescription).toBeTruthy();
    expect(metaDescription?.length ?? 0).toBeGreaterThan(50);

    const jsonLdScripts = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    expect(jsonLdScripts.length).toBeGreaterThanOrEqual(3);
    expect(jsonLdScripts.some((s) => s.includes("WebSite"))).toBe(true);
    expect(jsonLdScripts.some((s) => s.includes("HomeAndConstructionBusiness"))).toBe(true);
    expect(
      jsonLdScripts.some((s) => s.includes("https://www.instagram.com/bgclean_limpezaespecializada"))
    ).toBe(true);
    expect(jsonLdScripts.some((s) => s.includes("FAQPage"))).toBe(true);

    await expect(
      page.locator('head link[rel="me"][href="https://www.instagram.com/bgclean_limpezaespecializada"]')
    ).toHaveCount(1);
    await expect(
      page.locator('head link[rel="ard"][href="/.well-known/ard.json"]')
    ).toHaveCount(1);
    await expect(
      page.locator('head link[rel="icon"][href="/favicon-48x48.png"][sizes="48x48"]')
    ).toHaveCount(1);
    await expect(
      page.locator('footer a[rel~="me"][href="https://www.instagram.com/bgclean_limpezaespecializada"]')
    ).toHaveCount(1);

    // Interactive Before/After slider
    const slider = page.locator('input[type="range"]').first();
    await slider.fill("70");
    await expect(slider).toHaveValue("70");

    // Quote form submission opens WhatsApp automatically in one click
    await page.getByLabel(/nome completo/i).fill("Mariana Oliveira");
    await page.getByRole("textbox", { name: /whatsapp/i }).fill("17999998888");
    await page.getByLabel(/cidade \/ bairro/i).fill("Condomínio Damha - Rio Preto");
    const popupPromise = page.waitForEvent("popup");
    await page.getByRole("button", { name: /receber orçamento agora/i }).click();
    const popup = await popupPromise;
    expect(popup.url()).toMatch(/wa\.me|api\.whatsapp\.com/);
    await popup.close();
    await expect(
      page.getByRole("link", { name: /abrir whatsapp com orçamento pronto/i })
    ).toBeVisible();

    const accessibilityScan = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScan.violations).toEqual([]);
  });

  test("Service silo page renders with BreadcrumbList and contextual WhatsApp CTA", async ({
    page,
  }) => {
    await page.goto("/servicos/recuperacao-de-marmore");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toContainText("Mármore");

    const jsonLdScripts = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    expect(jsonLdScripts.some((s) => s.includes("BreadcrumbList"))).toBe(true);
    expect(jsonLdScripts.some((s) => s.includes("FAQPage"))).toBe(true);
    expect(jsonLdScripts.some((s) => s.includes('"@type":"Service"'))).toBe(true);

    const accessibilityScan = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScan.violations).toEqual([]);

    // Verify /servicos/limpeza-pos-obra dual city SEO, comparison table, checklist, and FAQs
    await page.goto("/servicos/limpeza-pos-obra");
    await expect(page).toHaveTitle(/Limpeza Pós-Obra em Rio Preto.*São José do Rio Preto/i);
    await expect(page.locator("h1")).toContainText("São José do Rio Preto");
    await expect(page.locator("h1")).toContainText("Rio Preto");
    await expect(page.locator("table")).toHaveCount(1);
    await expect(page.locator("#faq details")).toHaveCount(7);

    const posObraA11y = await new AxeBuilder({ page }).analyze();
    expect(posObraA11y.violations).toEqual([]);
  });

  test("City silo pages (Cedral and newly added Barretos / Aparecida d'Oeste) render localized copy and pass axe", async ({
    page,
  }) => {
    await page.goto("/atendimento/cedral");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toContainText("Cedral");
    await expect(
      page.locator('header nav[aria-label="Navegação principal"] a', { hasText: "Serviços" })
    ).toHaveAttribute("href", "#servicos");
    await expect(
      page.locator('header nav[aria-label="Navegação principal"] a', {
        hasText: "Dúvidas Frequentes",
      })
    ).toHaveAttribute("href", "#faq");
    await expect(page.locator("footer")).not.toContainText("Referências Regionais");
    await expect(page.locator("footer")).toContainText("Barretos");

    await page.goto("/atendimento/aparecida-d-oeste");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toContainText("Aparecida d'Oeste");

    const accessibilityScan = await new AxeBuilder({ page }).analyze();
    expect(accessibilityScan.violations).toEqual([]);
  });

  test("Technical SEO & GEO endpoints (/robots.txt, /sitemap.xml, /llms.txt) return 200 with required directives", async ({
    request,
  }) => {
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsTxt = await robotsRes.text();
    expect(robotsTxt).toContain("GPTBot");
    expect(robotsTxt).toContain("PerplexityBot");
    expect(robotsTxt).toContain("Google-Extended");
    expect(robotsTxt).toContain("OAI-SearchBot");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    expect(sitemapXml).toContain("/servicos/higienizacao-de-estofados");
    expect(sitemapXml).toContain("/atendimento/cedral");

    const llmsRes = await request.get("/llms.txt");
    expect(llmsRes.status()).toBe(200);
    const llmsTxt = await llmsRes.text();
    expect(llmsTxt).toContain("BGClean");
    expect(llmsTxt).toContain("São José do Rio Preto");
    expect(llmsTxt).toContain("https://www.instagram.com/bgclean_limpezaespecializada");

    expect((await request.get("/favicon.ico")).status()).toBe(200);
    expect((await request.get("/favicon-48x48.png")).status()).toBe(200);
    expect((await request.get("/favicon-96x96.png")).status()).toBe(200);
    expect((await request.get("/favicon-192x192.png")).status()).toBe(200);
    expect((await request.get("/apple-touch-icon.png")).status()).toBe(200);
    expect((await request.get("/manifest.webmanifest")).status()).toBe(200);

    // ARD v0.91 manifest & HTTP Link header
    const ardRes = await request.get("/.well-known/ard.json");
    expect(ardRes.status()).toBe(200);
    expect(ardRes.headers()["link"]).toContain("/.well-known/ard.json");
    const ardJson = (await ardRes.json()) as { entries: Array<{ identifier: string }> };
    expect(ardJson.entries.some((e) => e.identifier === "urn:air:bgcleanriopreto:mcp:services")).toBe(
      true
    );

    // MCP HTTP JSON-RPC endpoint
    const mcpCardRes = await request.get("/api/mcp");
    expect(mcpCardRes.status()).toBe(200);

    const mcpCallRes = await request.post("/api/mcp", {
      data: {
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: { name: "check_city_coverage", arguments: { city: "Cedral" } },
      },
    });
    expect(mcpCallRes.status()).toBe(200);
    const mcpCallJson = (await mcpCallRes.json()) as {
      result: { structuredContent: { covered: boolean } };
    };
    expect(mcpCallJson.result.structuredContent.covered).toBe(true);
  });
});
