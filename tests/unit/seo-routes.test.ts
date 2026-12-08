import { describe, expect, it } from "vitest";
import { GET as getLlmsRoute } from "@/app/llms.txt/route";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { siteConfig } from "@/config/site";
import { BEFORE_AFTER_CASES, getBeforeAfterById } from "@/data/before-after";
import { CITIES, FEATURED_CITIES, getCityBySlug, slugifyCityName } from "@/data/cities";
import { getServiceBySlug, SERVICES } from "@/data/services";
import { buildLlmsTxt } from "@/lib/llms";

describe("SEO & GEO routes and data catalogs", () => {
  it("allows all search and AI crawlers in robots.ts", () => {
    const result = robots();
    const rules = Array.isArray(result.rules) ? result.rules : [result.rules];
    const agents = rules.map((r) => r.userAgent);
    expect(agents).toContain("*");
    expect(agents).toContain("GPTBot");
    expect(agents).toContain("OAI-SearchBot");
    expect(agents).toContain("PerplexityBot");
    expect(agents).toContain("Google-Extended");
    expect(result.sitemap).toBe(`${siteConfig.domain}/sitemap.xml`);
  });

  it("generates sitemap.xml with all public routes (Home + 5 services + 117 DDD 17 cities)", () => {
    const entries = sitemap();
    expect(CITIES).toHaveLength(117);
    expect(FEATURED_CITIES).toHaveLength(12);
    expect(entries).toHaveLength(1 + SERVICES.length + CITIES.length);
    expect(entries[0]?.priority).toBe(1.0);

    const serviceUrls = entries.filter((e) => e.url.includes("/servicos/"));
    expect(serviceUrls).toHaveLength(5);
    expect(serviceUrls.every((e) => e.priority === 0.9)).toBe(true);

    const cityUrls = entries.filter((e) => e.url.includes("/atendimento/"));
    expect(cityUrls).toHaveLength(117);
    expect(cityUrls.every((e) => e.priority === 0.8)).toBe(true);
    expect(cityUrls.some((e) => e.url.endsWith("/atendimento/cedral"))).toBe(true);
    expect(cityUrls.some((e) => e.url.endsWith("/atendimento/barretos"))).toBe(true);
    expect(cityUrls.some((e) => e.url.endsWith("/atendimento/aparecida-d-oeste"))).toBe(true);
  });

  it("serves /llms.txt with all 5 services and 7 cities synchronized with siteConfig", async () => {
    const response = getLlmsRoute();
    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toContain("text/plain");

    const text = await response.text();
    expect(text).toBe(buildLlmsTxt());
    expect(text).toContain(siteConfig.name);
    expect(text).toContain("Identidade Oficial e Desambiguação Regional");
    expect(text).toContain("https://www.instagram.com/bgclean_limpezaespecializada");
    expect(text).toContain("Cedral");
    expect(text).toContain("São José do Rio Preto");
    for (const service of SERVICES) {
      expect(text).toContain(`/servicos/${service.slug}`);
    }
  });

  it("resolves catalog lookups cleanly and returns undefined for unknown slugs", () => {
    expect(getServiceBySlug("recuperacao-de-marmore")?.name).toBe(
      "Recuperação de Mármore, Granito, Pisos e Pedras"
    );
    expect(getServiceBySlug("inexistente")).toBeUndefined();

    expect(slugifyCityName("Aparecida d'Oeste")).toBe("aparecida-d-oeste");
    expect(getCityBySlug("cedral")?.name).toBe("Cedral");
    expect(getCityBySlug("barretos")?.name).toBe("Barretos");
    expect(getCityBySlug("aparecida-d-oeste")?.name).toBe("Aparecida d'Oeste");
    expect(getCityBySlug("inexistente")).toBeUndefined();

    expect(getBeforeAfterById("marmore-polimento")?.title).toContain("Mármore");
    expect(getBeforeAfterById("inexistente")).toBeUndefined();
    expect(BEFORE_AFTER_CASES).toHaveLength(3);
  });
});
