import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { pageMetadata } from "../../_lib/site";
import { JsonLd } from "../_components/JsonLd";
import { Reveal } from "../_components/Reveal";
import { WaitlistSection } from "../_components/WaitlistSection";
import { webPageNode } from "../_lib/siteSchema";

const PAGE = {
  path: "/pricing",
  title: "Pricing & Fair Billing | Flashslides",
  description:
    "Simple, fair presentation billing: pay only for completed decks, never for failed runs or layout retries. Join the early-access waitlist.",
};

export const metadata = pageMetadata(PAGE);

const PLANS = [
  {
    id: "early-access",
    name: "Early Access",
    price: "Waitlist invite",
    cadence: "Starter credits included at launch",
    description:
      "For individuals testing Flashslides in Claude Code, Codex, or Cursor as we roll out invites.",
    featured: false,
    cta: "Join the waitlist",
    href: "#waitlist",
    features: [
      "Remote MCP server & Claude plugin access",
      "HTML presenter mode, PDF & editable PPTX",
      "Brand extraction from any website URL",
      "Starter deck credits included on invite",
    ],
  },
  {
    id: "pay-as-you-go",
    name: "Pay-as-you-go",
    price: "Per finished deck",
    cadence: "No seat tax · No monthly lock-in",
    description:
      "Built for founders, engineers, and consultants who want predictable usage-based billing without wasted subscriptions.",
    featured: true,
    cta: "Reserve early access",
    href: "#waitlist",
    features: [
      "Charged only when a deck completes cleanly",
      "Failed builds and layout retries are never billed",
      "Targeted single-slide edits without rebuilding the deck",
      "Every deck includes HTML, PDF & editable PPTX",
      "Multilingual output in any language your agent speaks",
    ],
  },
  {
    id: "teams",
    name: "Teams & Agencies",
    price: "Volume billing",
    cadence: "Shared workspaces & brand systems",
    description:
      "For consulting firms, agencies, and product organizations generating client and executive decks at scale.",
    featured: false,
    cta: "Join waitlist for teams",
    href: "#waitlist",
    features: [
      "Consolidated team billing & usage controls",
      "Reusable client & house brand presets",
      "Higher parallel deck generation concurrency",
      "Dedicated onboarding for internal MCP agents",
    ],
  },
] as const;

const GUARANTEES = [
  {
    title: "Zero failed-run charges",
    body: "If a build errors out or fails layout verification, you are never billed for it.",
  },
  {
    title: "All 3 formats included",
    body: "Every completed run delivers HTML, PDF and PowerPoint — never upsold separately.",
  },
  {
    title: "No viewer accounts",
    body: "Share finished decks with unlimited teammates, investors, or clients without per-seat fees.",
  },
] as const;

export default function PricingPage() {
  return (
    <>
      <JsonLd
        graph={[
          webPageNode({
            path: PAGE.path,
            name: PAGE.title,
            description: PAGE.description,
          }),
        ]}
      />
      <section className="on-wash border-b border-[color:var(--color-rule-soft)] pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div
          style={{ paddingInline: "var(--gutter-x)" }}
          className="mx-auto max-w-[var(--container-main-padded)]"
        >
          <Reveal>
            <h1 className="display max-w-[16ch] text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.03] text-[color:var(--color-heading)]">
              Pay for finished decks,{" "}
              <span className="display-muted">never for retries.</span>
            </h1>
            <p className="mt-6 max-w-[54ch] text-pretty text-[16.5px] leading-[1.65] text-[color:var(--color-text-soft)] sm:text-[18px]">
              Flashslides is currently in pre-launch early access. Final
              per-deck rates will be published ahead of general availability,
              built around one rule: you only pay when you get a finished deck.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="on-paper py-16 sm:py-24">
        <div
          style={{ paddingInline: "var(--gutter-x)" }}
          className="mx-auto max-w-[var(--container-main-padded)]"
        >
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {PLANS.map((plan) => (
              <Reveal key={plan.id}>
                <article
                  className={`flex h-full flex-col justify-between rounded-[var(--radius-card)] p-6 sm:p-8 ${
                    plan.featured
                      ? "on-navy"
                      : "fs-card bg-white"
                  }`}
                >
                  <div>
                    <h2
                      className={`text-[20px] font-medium ${
                        plan.featured ? "text-white" : "text-[#0b1d3f]"
                      }`}
                    >
                      {plan.name}
                    </h2>

                    <div
                      className={`display mt-3 text-[clamp(1.75rem,2.6vw,2.2rem)] leading-[1.1] ${
                        plan.featured ? "text-white" : "text-[#0b1d3f]"
                      }`}
                    >
                      {plan.price}
                    </div>
                    <p
                      className={`mt-1.5 text-[14px] ${
                        plan.featured ? "text-[#9db0d6]" : "text-[#586c94]"
                      }`}
                    >
                      {plan.cadence}
                    </p>

                    <p
                      className={`mt-4 text-[14.5px] leading-[1.6] ${
                        plan.featured ? "text-[#c3d0ea]" : "text-[#2a3f72]"
                      }`}
                    >
                      {plan.description}
                    </p>

                    <ul
                      className={`mt-6 flex flex-col gap-3 border-t pt-6 ${
                        plan.featured
                          ? "border-white/12"
                          : "border-[color:var(--color-rule-soft)]"
                      }`}
                    >
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className={`flex items-start gap-2.5 text-[14px] leading-[1.5] ${
                            plan.featured ? "text-[#e8eefb]" : "text-[#0b1d3f]"
                          }`}
                        >
                          <Check
                            aria-hidden="true"
                            className={`mt-0.5 size-4 shrink-0 ${
                              plan.featured ? "text-white" : "text-black"
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={plan.href}
                    className={`mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[8px] px-4 text-[14px] font-medium transition-colors ${
                      plan.featured
                        ? "bg-[#fafbff] text-[#0b1d3f] hover:bg-[#d6e1f8]"
                        : "border border-[#0b1d3f]/14 bg-[#fafbff] text-[#0b1d3f] hover:border-[#0b1d3f]/28 hover:bg-[#f1f5ff]"
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="on-mist mt-14 grid grid-cols-1 gap-4 rounded-[var(--radius-outer)] p-6 sm:grid-cols-3 sm:p-8">
              {GUARANTEES.map((g) => (
                <div key={g.title}>
                  <h3 className="text-[15.5px] font-medium text-[#0b1d3f]">
                    {g.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.55] text-[color:var(--color-muted)]">
                    {g.body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <p className="mt-8 text-center text-[14.5px] text-[#586c94]">
            Have questions about data handling or MCP setup?{" "}
            <Link
              href="/security"
              className="font-medium text-[#1b4fcc] underline decoration-[#2a6af2]/35 underline-offset-4 hover:text-[#0b1d3f]"
            >
              Read our security architecture
            </Link>{" "}
            or{" "}
            <Link
              href="/#faq"
              className="font-medium text-[#1b4fcc] underline decoration-[#2a6af2]/35 underline-offset-4 hover:text-[#0b1d3f]"
            >
              browse the FAQ
            </Link>
            .
          </p>
        </div>
      </section>

      <WaitlistSection />
    </>
  );
}
