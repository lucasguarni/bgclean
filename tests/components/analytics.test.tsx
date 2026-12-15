import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { TrackedWhatsAppLink } from "@/components/analytics/TrackedWhatsAppLink";

let mockPathname = "/";

vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
}));

vi.mock("next/script", () => ({
  default: (props: { id?: string; src?: string; children?: string }) => (
    <script data-testid={props.id ?? "ga4-script"} data-src={props.src}>
      {props.children}
    </script>
  ),
}));

describe("Analytics components", () => {
  afterEach(() => {
    delete window.gtag;
    mockPathname = "/";
    vi.restoreAllMocks();
  });

  it("renders nothing when measurementId is missing", () => {
    const { container } = render(<GoogleAnalytics />);
    expect(container.firstChild).toBeNull();
  });

  it("loads GA4 scripts and tracks page_view on mount and SPA navigation", () => {
    const gtagSpy = vi.fn();
    window.gtag = gtagSpy;

    const { rerender } = render(<GoogleAnalytics measurementId="G-BGCLEAN123" />);
    expect(screen.getByTestId("ga4-script")).toHaveAttribute(
      "data-src",
      "https://www.googletagmanager.com/gtag/js?id=G-BGCLEAN123"
    );
    expect(screen.getByTestId("ga4-init")).toHaveTextContent("send_page_view: false");
    expect(gtagSpy).toHaveBeenCalledWith(
      "event",
      "page_view",
      expect.objectContaining({ page_path: "/" })
    );

    mockPathname = "/atendimento/cedral";
    rerender(<GoogleAnalytics measurementId="G-BGCLEAN123" />);
    expect(gtagSpy).toHaveBeenCalledWith(
      "event",
      "page_view",
      expect.objectContaining({ page_path: "/atendimento/cedral" })
    );
  });

  it("tracks whatsapp_click on TrackedWhatsAppLink click and passes axe", async () => {
    const user = userEvent.setup();
    const gtagSpy = vi.fn();
    const onClickSpy = vi.fn();
    window.gtag = gtagSpy;

    const { container } = render(
      <TrackedWhatsAppLink
        href="https://wa.me/5517999999999"
        ctaLocation="hero"
        serviceName="Higienização de Estofados"
        onClick={(event) => {
          event.preventDefault();
          onClickSpy();
        }}
      >
        Falar no WhatsApp
      </TrackedWhatsAppLink>
    );

    await user.click(screen.getByRole("link", { name: "Falar no WhatsApp" }));
    expect(gtagSpy).toHaveBeenCalledWith("event", "whatsapp_click", {
      cta_location: "hero",
      service_name: "Higienização de Estofados",
    });
    expect(onClickSpy).toHaveBeenCalledOnce();
    expect(await axe(container)).toHaveNoViolations();
  });
});
