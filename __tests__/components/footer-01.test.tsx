import React from "react";
import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

import Footer01, { Container, StatusDot, ASCI_FOOTER_COLUMNS } from "@/components/ui/footer-01";
import Footer01Demo from "@/components/ui/demo";

describe("Footer01 UI Component with ASCI Academy Details", () => {
  it("renders Footer01 with ASCI Academy branding, columns, and watermark", () => {
    const html = renderToStaticMarkup(<Footer01 />);

    // Brand and Tagline
    expect(html).toContain("ASCI");
    expect(html).toContain("Academy of Software Craft &amp; Intelligence");
    expect(html).toContain("The platform for software craft &amp; intelligence.");

    // Newsletter input & button
    expect(html).toContain('id="footer-01-email"');
    expect(html).toContain('type="email"');

    // Canonical ASCI Columns
    expect(html).toContain("Curriculum");
    expect(html).toContain("Ecosystem");
    expect(html).toContain("Career Radar");
    expect(html).toContain("Company");

    // Internal routes
    expect(html).toContain('href="/courses"');
    expect(html).toContain('href="/dsa"');
    expect(html).toContain('href="/projects"');
    expect(html).toContain('href="/competitions"');
    expect(html).toContain('href="/career"');

    // System Status indicator
    expect(html).toContain("All systems operational");

    // Socials
    expect(html).toContain("aria-label=\"GitHub\"");
    expect(html).toContain("aria-label=\"X\"");
    expect(html).toContain("aria-label=\"LinkedIn\"");
    expect(html).toContain("aria-label=\"YouTube\"");

    // Giant Watermark
    expect(html).toContain("ASCI");
  });

  it("renders Footer01Demo wrapper successfully", () => {
    const html = renderToStaticMarkup(<Footer01Demo />);
    expect(html).toContain("ASCI");
    expect(html).toContain("Academy of Software Craft &amp; Intelligence");
  });

  it("renders customizable props when passed", () => {
    const customColumns = [
      {
        title: "Platform",
        links: ["Features", "Pricing"],
      },
    ];

    const html = renderToStaticMarkup(
      <Footer01
        brandName="Custom Platform"
        brandTagline="Engineering for Tomorrow"
        watermarkText="CUSTOM"
        columns={customColumns}
        statusText="Operational"
      />
    );

    expect(html).toContain("Custom Platform");
    expect(html).toContain("Engineering for Tomorrow");
    expect(html).toContain("CUSTOM");
    expect(html).toContain("Platform");
    expect(html).toContain("Features");
    expect(html).toContain("Pricing");
    expect(html).toContain("Operational");
  });

  it("renders Container primitive and StatusDot with varying tones", () => {
    const containerHtml = renderToStaticMarkup(<Container width="wide">Content</Container>);
    expect(containerHtml).toContain("max-w-7xl");
    expect(containerHtml).toContain("Content");

    const dotSuccess = renderToStaticMarkup(<StatusDot tone="success" pulse />);
    expect(dotSuccess).toContain("bg-[#0D6EFD]");
    expect(dotSuccess).toContain("animate-ping");

    const dotWarning = renderToStaticMarkup(<StatusDot tone="warning" pulse={false} />);
    expect(dotWarning).toContain("bg-amber-500");
    expect(dotWarning).not.toContain("animate-ping");
  });
});
