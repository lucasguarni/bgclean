import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import { CITIES } from "@/data/cities";
import { HOME_FAQS, SERVICES } from "@/data/services";
import {
  buildBreadcrumbSchema,
  buildBusinessSchema,
  buildFaqSchema,
  buildServiceSchema,
  buildWebsiteSchema,
  serializeJsonLd,
} from "@/lib/schema";

describe("JSON-LD schema builders", () => {
  it("builds HomeAndConstructionBusiness with entity disambiguation, sameAs, geo, 117 cities and 5 services", () => {
    const schema = buildBusinessSchema("/");
    expect(schema["@type"]).toBe("HomeAndConstructionBusiness");
    expect(schema["url"]).toBe(siteConfig.domain);
    expect(schema["legalName"]).toBe("BGClean Limpeza Especializada");

    const sameAs = schema["sameAs"] as string[];
    expect(sameAs).toContain("https://www.instagram.com/bgclean_limpezaespecializada");

    const logo = schema["logo"] as { "@type": string; url: string };
    expect(logo["@type"]).toBe("ImageObject");
    expect(logo.url).toBe(`${siteConfig.domain}${siteConfig.logo.defaultSrc}`);

    const alternateName = schema["alternateName"] as string[];
    expect(alternateName).toContain("@bgclean_limpezaespecializada");
    expect(alternateName).toContain("BGClean DDD 17");

    const geo = schema["geo"] as { "@type": string; latitude: number; longitude: number };
    expect(geo["@type"]).toBe("GeoCoordinates");
    expect(typeof geo.latitude).toBe("number");

    const areaServed = schema["areaServed"] as Array<{ name: string }>;
    expect(areaServed).toHaveLength(CITIES.length);
    expect(areaServed.some((c) => c.name.includes("Cedral"))).toBe(true);

    const catalog = schema["hasOfferCatalog"] as { itemListElement: unknown[] };
    expect(catalog.itemListElement).toHaveLength(SERVICES.length);
  });

  it("builds WebSite schema referencing organization publisher", () => {
    const website = buildWebsiteSchema();
    expect(website["@type"]).toBe("WebSite");
    expect(website["inLanguage"]).toBe("pt-BR");
    expect(website["publisher"]).toEqual({ "@id": `${siteConfig.domain}/#organization` });
  });

  it("builds subpage canonical URL when pagePath is provided", () => {
    const schema = buildBusinessSchema("/servicos/recuperacao-de-marmore");
    expect(schema["url"]).toBe(`${siteConfig.domain}/servicos/recuperacao-de-marmore`);
  });

  it("builds FAQPage schema synchronized 1:1 with FAQ items", () => {
    const schema = buildFaqSchema(HOME_FAQS);
    expect(schema["@type"]).toBe("FAQPage");
    const mainEntity = schema["mainEntity"] as Array<{
      name: string;
      acceptedAnswer: { text: string };
    }>;
    expect(mainEntity).toHaveLength(HOME_FAQS.length);
    expect(mainEntity[0]?.name).toBe(HOME_FAQS[0]?.question);
    expect(mainEntity[0]?.acceptedAnswer.text).toBe(HOME_FAQS[0]?.answer);
  });

  it("builds BreadcrumbList schema with sequential positions", () => {
    const schema = buildBreadcrumbSchema([
      { name: "Início", path: "/" },
      { name: "Serviços", path: "/#servicos" },
      { name: "Limpeza Pós-Obra", path: "/servicos/limpeza-pos-obra" },
    ]);
    expect(schema["@type"]).toBe("BreadcrumbList");
    const items = schema["itemListElement"] as Array<{ position: number; item: string }>;
    expect(items).toHaveLength(3);
    expect(items[0]?.item).toBe(siteConfig.domain);
    expect(items[2]?.position).toBe(3);
    expect(items[2]?.item).toBe(`${siteConfig.domain}/servicos/limpeza-pos-obra`);
  });

  it("escapes < characters to prevent script injection in JSON-LD", () => {
    const serialized = serializeJsonLd({ text: "</script><script>alert(1)</script>" });
    expect(serialized).not.toContain("</script>");
    expect(serialized).toContain("\\u003c/script>");
  });

  it("builds dedicated Service JSON-LD linked to #organization with both Rio Preto and São José do Rio Preto", () => {
    const posObra = SERVICES.find((s) => s.slug === "limpeza-pos-obra");
    expect(posObra).toBeDefined();
    if (!posObra) return;

    const schema = buildServiceSchema(posObra);
    expect(schema["@type"]).toBe("Service");
    expect(schema["@id"]).toBe(`${siteConfig.domain}/servicos/limpeza-pos-obra#service`);
    expect(schema["serviceType"]).toBe("Limpeza Pós-Obra");
    expect(schema["provider"]).toEqual({ "@id": `${siteConfig.domain}/#organization` });

    const areaServed = schema["areaServed"] as Array<{ name: string; alternateName?: string }>;
    expect(areaServed[0]?.name).toBe("São José do Rio Preto");
    expect(areaServed[0]?.alternateName).toBe("Rio Preto");
  });

  it("ensures every service covers both Rio Preto and São José do Rio Preto with deep structured content", () => {
    for (const service of SERVICES) {
      const combinedSeo = `${service.seo.title} ${service.seo.description} ${service.h1}`;
      expect(combinedSeo).toContain("São José do Rio Preto");
      expect(combinedSeo).toContain("Rio Preto");
      expect(service.detailedChecklist.groups.length).toBeGreaterThanOrEqual(3);
      expect(service.comparison.rows.length).toBeGreaterThanOrEqual(4);
      expect(service.idealProfiles.items.length).toBeGreaterThanOrEqual(3);
      const minFaqs = service.slug === "limpeza-pos-obra" ? 7 : 5;
      expect(service.faqs.length).toBeGreaterThanOrEqual(minFaqs);
    }
  });
});
