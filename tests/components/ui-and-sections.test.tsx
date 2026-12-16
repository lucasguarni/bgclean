import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { StickyHeader } from "@/components/layout/StickyHeader";
import { BeforeAfterShowcase } from "@/components/sections/BeforeAfterShowcase";
import { DifferentialsBar } from "@/components/sections/DifferentialsBar";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { HeroSection } from "@/components/sections/HeroSection";
import { QuoteFormSection } from "@/components/sections/QuoteFormSection";
import { ServiceChecklistSection } from "@/components/sections/ServiceChecklistSection";
import { ServiceComparisonSection } from "@/components/sections/ServiceComparisonSection";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ActionLink, Button } from "@/components/ui/Button";
import { BEFORE_AFTER_CASES } from "@/data/before-after";
import { HOME_FAQS, SERVICES } from "@/data/services";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    const { src, alt, width, height, className } = props;
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={String(src)} alt={String(alt)} width={Number(width)} height={Number(height)} className={String(className ?? "")} />;
  },
}));

describe("UI & Section Components + Accessibility", () => {
  it("renders Button and ActionLink variants without axe violations", async () => {
    const { container } = render(
      <div>
        <Button variant="whatsapp">Enviar</Button>
        <ActionLink href="/servicos/limpeza-pos-obra" variant="secondary">
          Interno
        </ActionLink>
        <ActionLink href="https://wa.me/5517999999999" external variant="outline-dark">
          Externo
        </ActionLink>
      </div>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it("renders Breadcrumbs and JsonLd safely", async () => {
    const { container } = render(
      <div>
        <Breadcrumbs
          items={[
            { name: "Início", path: "/" },
            { name: "Serviços", path: "/#servicos" },
            { name: "Recuperação de Mármore", path: "/servicos/recuperacao-de-marmore" },
          ]}
        />
        <JsonLd data={{ "@type": "FAQPage", mainEntity: [] }} />
      </div>
    );
    expect(screen.getByText("Recuperação de Mármore")).toHaveAttribute("aria-current", "page");
    expect(container.querySelector('script[type="application/ld+json"]')).not.toBeNull();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("opens and closes StickyHeader mobile drawer including Escape key", async () => {
    const user = userEvent.setup();
    const { container } = render(<StickyHeader />);
    const toggle = screen.getByRole("button", { name: /abrir menu/i });

    await user.click(toggle);
    expect(screen.getByRole("navigation", { name: /navegação mobile/i })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("navigation", { name: /navegação mobile/i })).not.toBeInTheDocument();

    await user.click(toggle);
    const mobileLinks = screen.getAllByRole("link", { name: "Serviços" });
    await user.click(mobileLinks[mobileLinks.length - 1] as HTMLElement);
    expect(screen.queryByRole("navigation", { name: /navegação mobile/i })).not.toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("renders Hero, ServicesGrid, Differentials, Testimonials, Footer and FloatingWhatsApp cleanly", async () => {
    const { container } = render(
      <div>
        <HeroSection />
        <ServicesGrid />
        <DifferentialsBar />
        <TestimonialsSection />
        <Footer />
        <FloatingWhatsApp serviceName="Limpeza Pós-Obra" />
      </div>
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("São José do Rio Preto");
    expect(screen.getAllByRole("link", { name: /saiba mais/i })).toHaveLength(5);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("updates BeforeAfterShowcase slider position and passes axe", async () => {
    const { container } = render(<BeforeAfterShowcase items={BEFORE_AFTER_CASES} />);
    const sliders = screen.getAllByRole("slider");
    expect(sliders).toHaveLength(3);

    fireEvent.change(sliders[0] as HTMLElement, { target: { value: "75" } });
    expect(sliders[0]).toHaveValue("75");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("renders single BeforeAfterShowcase item centered and FaqAccordion in SSR DOM", async () => {
    const firstCase = BEFORE_AFTER_CASES[0];
    const firstFaq = HOME_FAQS[0];
    if (!firstCase || !firstFaq) {
      throw new Error("Expected at least one case and FAQ");
    }
    const { container } = render(
      <div>
        <BeforeAfterShowcase items={[firstCase]} />
        <FaqAccordion items={HOME_FAQS} />
      </div>
    );
    expect(screen.getByText(firstFaq.answer)).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("validates and submits QuoteFormSection covering error and success states", async () => {
    const user = userEvent.setup();
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    const gtagSpy = vi.fn();
    window.gtag = gtagSpy;
    const { container } = render(<QuoteFormSection />);

    await user.click(screen.getByRole("button", { name: /receber orçamento agora/i }));
    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(/revise os campos/i);
    });
    expect(openSpy).not.toHaveBeenCalled();
    expect(gtagSpy).not.toHaveBeenCalled();

    await user.type(screen.getByLabelText(/nome completo/i), "Mariana Oliveira");
    await user.type(screen.getByLabelText(/whatsapp/i), "17999998888");
    await user.selectOptions(screen.getByLabelText(/serviço desejado/i), "recuperacao-de-marmore");
    await user.type(screen.getByLabelText(/cidade \/ bairro/i), "Damha - Rio Preto");

    await user.click(screen.getByRole("button", { name: /receber orçamento agora/i }));
    await waitFor(() => {
      expect(gtagSpy).toHaveBeenCalledWith("event", "generate_lead", {
        lead_source: "quote_form",
        service_slug: "recuperacao-de-marmore",
        service_name: "Recuperação de Mármore, Granito, Pisos e Pedras",
        source_path: "/",
      });
      expect(openSpy).toHaveBeenCalledWith(
        expect.stringContaining("https://wa.me/"),
        "_blank",
        "noopener,noreferrer"
      );
      expect(
        screen.getByRole("link", { name: /abrir whatsapp com orçamento pronto/i })
      ).toHaveAttribute("href", expect.stringContaining("https://wa.me/"));
    });

    delete window.gtag;
    openSpy.mockRestore();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("renders ServiceChecklistSection and ServiceComparisonSection without axe violations", async () => {
    const posObra = SERVICES.find((s) => s.slug === "limpeza-pos-obra");
    expect(posObra).toBeDefined();
    if (!posObra) return;

    const { container } = render(
      <>
        <ServiceChecklistSection
          checklist={posObra.detailedChecklist}
          idealProfiles={posObra.idealProfiles}
        />
        <ServiceComparisonSection comparison={posObra.comparison} />
      </>
    );

    expect(screen.getByText(posObra.detailedChecklist.heading)).toBeInTheDocument();
    expect(screen.getByText(posObra.idealProfiles.heading)).toBeInTheDocument();
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });
});
