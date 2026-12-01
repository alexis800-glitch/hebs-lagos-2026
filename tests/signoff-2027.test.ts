/**
 * The content sign-off register (lib/content/signoff-2027.ts), its decision
 * record (lib/content/signoff-decisions-2027.ts), the media records and the
 * review page.
 */
import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { blockStatus, contentRegister } from "../lib/content/2027";
import { HOME, homeCopyBlocks, homeCopyStatus } from "../lib/content/home-2027";
import { LAYOUT_COPY, layoutStatuses } from "../lib/content/layout-copy-2027";
import { SIGNOFF_DECISIONS, latestDecision, wordingApproved, type SignoffDecision } from "../lib/content/signoff-decisions-2027";

/** The decisions as they stood before the launch wording approval of 21 Nov 2026: the review workflow is tested against these. */
const PRE_LAUNCH = SIGNOFF_DECISIONS.filter((d) => !d.item.startsWith("launch:") && !d.item.startsWith("correction:"));
import {
  FIRST_LAUNCH, PAGE_KIND, approvalBlocks, firstLaunchDecisions, mediaRecords, pendingDecisions, signoffCounts, signoffItems,
} from "../lib/content/signoff-2027";
import { REVIEW_ASSETS } from "../lib/assets/home-2027-review";
import { TICKET_SALES, portalLink } from "../lib/integrations/registration-2027";
import { launchBlockers, pageStatuses, type LaunchConfig } from "../lib/launch-2027";
import { isWithheld } from "../middleware";
import { SITE_PAGES } from "../lib/site/2027";
import { TicketsPage } from "../components/2027/editorial/inner";

const OPEN: LaunchConfig = {
  authorisation: { by: "Owner (test)", on: "2027-06-01", reference: "test" },
  pages: SITE_PAGES.map((p) => p.id),
  origin: { status: "approved", value: "https://www.hebslagos.com", source: "test" },
};
const decided = (item: string, extra: Partial<SignoffDecision>): SignoffDecision => ({ item, decision: "approved", by: "Test", on: "2026-11-11", reference: "test", ...extra });

describe("sign-off register", () => {
  const items = signoffItems(PRE_LAUNCH);

  it("lists every unapproved copy block and every inventoried layout string, once", () => {
    const ids = items.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const e of contentRegister().filter((x) => x.status !== "approved" && !/^(education|qr)\./.test(x.key))) expect(ids, e.key).toContain(e.key);
    for (const s of LAYOUT_COPY) expect(ids, s.key).toContain(s.key);
  });

  it("lists every homepage line except the directive's own headlines", () => {
    const listed = new Set(items.filter((i) => i.id.startsWith("home.")).map((i) => i.id));
    for (const b of homeCopyBlocks()) expect(listed.has(b.key), b.key).toBe(!b.directive);
  });

  it("puts every item in one category, and A and B items in a block", () => {
    for (const i of items) {
      expect(["A", "B", "C"]).toContain(i.category);
      if (i.category === "C") expect(i.dependsOn.length, i.id).toBeGreaterThan(0);
      else expect(i.block, i.id).toBeDefined();
      if (i.category === "A") expect(i.approver).toBe("Veridion");
      if (i.category === "B") expect(["Mrs. Shuler", "HEBS organisers"]).toContain(i.approver);
    }
  });

  it("keeps navigation, buttons, notices and image descriptions routine", () => {
    const of = (text: string) => items.find((i) => i.text === text);
    for (const t of ["Skip to content", "Privacy Policy", "Take part", "Ticket sales."]) expect(of(t)?.category, t).toBe("A");
    expect(items.filter((i) => i.kind === "Image description" || i.kind === "Search and social").every((i) => i.category === "A")).toBe(true);
    expect(items.filter((i) => i.kind === "Status notice" && i.category !== "A").every((i) => i.approver === "HEBS organisers")).toBe(true);
  });

  it("holds form wording and ticket commitments until their decisions", () => {
    expect(items.filter((i) => i.kind === "Form wording").every((i) => i.category === "C")).toBe(true);
    // The ticketing commitments are not on production until approved, so they are not in the inventory.
    expect(items.find((i) => i.id === "pages.tickets.willSupportNote")?.category).toBe("C");
    expect(items.find((i) => i.id === "pages.tickets.willSupportNote")?.tier).toBe(3);
    expect(items.some((i) => i.text === "Secure online payment")).toBe(false);
  });

  it("counts add up, and Mrs. Shuler's share is a short list of blocks", () => {
    const c = signoffCounts(items);
    const sum = (r: Record<string, number>) => Object.values(r).reduce((a, b) => a + b, 0);
    expect(sum(c.byCategory)).toBe(c.open);
    expect(sum(c.byApprover)).toBe(c.open);
    expect(c.byCategory.A).toBeGreaterThan(c.byCategory.B);
    expect(c.blocks.owner).toBeLessThan(20);
  });

  it("no longer lists the decided venue name, logo or web address", () => {
    const d = pendingDecisions(items).map((x) => x.decision).join(" ");
    expect(d).not.toMatch(/D9|D3|D7/);
    expect(firstLaunchDecisions(items).map((x) => x.decision).join(" ")).not.toMatch(/D9|D3|D7/);
    // The written launch authorisation is recorded (lib/launch-2027-config.ts, 21 Nov 2026).
    expect(firstLaunchDecisions(items).map((x) => x.decision).join(" ")).not.toMatch(/Written launch authorisation/);
  });
});

describe("decisions", () => {
  it("records Veridion's verification and the HEBS management launch wording decision, nothing on Mrs. Shuler's behalf", () => {
    expect(SIGNOFF_DECISIONS.length).toBeGreaterThan(0);
    for (const d of SIGNOFF_DECISIONS) {
      expect(d.by).not.toMatch(/Shuler/);
      // The owner's venue-name decision V-1 (29 Nov 2026), the one correction recorded on the owner's own authority.
      if (d.item === "correction:venue-name-2026-11-29") {
        expect(d.by).toBe("Lex (owner), decision V-1");
        expect(d.on).toBe("2026-11-29");
        expect(d.reference).toMatch(/2027-launch-record\.md/);
        expect(Object.values(d.texts ?? {}).every((t) => t.includes("NJS Royale Beach Resort"))).toBe(true);
        continue;
      }
      // The owner's booking-portal decision (W-1 PR-2, option (b), 1 Dec 2026), recorded on the owner's own authority.
      if (d.item === "correction:booking-portal-2026-12-01") {
        expect(d.by).toBe("Lex (owner), W-1 PR-2 option (b)");
        expect(d.on).toBe("2026-12-01");
        expect(d.reference).toMatch(/2027-launch-record\.md/);
        expect(Object.keys(d.texts ?? {})).toHaveLength(17);
        continue;
      }
      if (d.item.startsWith("correction:")) {
        expect(d.by).toMatch(/^HEBS management/);
        expect(["2026-11-22", "2026-11-23"]).toContain(d.on);
        expect(d.reference).toMatch(/2027-launch-record\.md/);
        continue;
      }
      if (d.item.startsWith("launch:")) {
        expect(d.by).toMatch(/^HEBS management/);
        expect(d.on).toBe("2026-11-21");
        expect(d.reference).toMatch(/2027-launch-record\.md/);
        continue;
      }
      expect(d.by).toBe("Veridion");
      expect(d.reference).toMatch(/2027-veridion-verification\.md/);
      expect(d.item).toMatch(/^block:routine-/);
    }
  });

  it("does not approve the ticketing commitments while sales and payments are closed", () => {
    const launch = SIGNOFF_DECISIONS.find((d) => d.item.startsWith("launch:"))!;
    expect(Object.keys(launch.texts ?? {}).filter((k) => k.startsWith("pages.tickets.willSupport"))).toEqual([]);
  });

  it("Veridion's approvals cover only routine wording, still word for word as approved", () => {
    const items = signoffItems(PRE_LAUNCH);
    for (const d of SIGNOFF_DECISIONS.filter((x) => x.by === "Veridion")) {
      for (const [key, text] of Object.entries(d.texts ?? {})) {
        const i = items.find((x) => x.id === key);
        // A line retired from the site since (the destination caption, 22 Nov 2026) has nothing left to check.
        if (!i) continue;
        expect(i?.category, key).toBe("A");
        // A line a later recorded correction replaced (the venue name, decision V-1) answers to that correction,
        // approved word for word under the full record.
        const latest = latestDecision(key);
        if (latest !== d) {
          expect(latest?.item, key).toMatch(/^correction:/);
          expect(i?.text, key).toBe(latest?.texts?.[key]);
          expect(signoffItems().find((x) => x.id === key)?.status, key).toBe("approved");
          continue;
        }
        expect(i?.text, key).toBe(text);
        expect(i?.status, key).toBe("approved");
      }
    }
  });

  it("an approval covers exactly the wording approved", () => {
    const block = { status: "provisional" as const, text: "Contact us" };
    const ok = [decided("pages.contact.title", { text: "Contact us" })];
    expect(blockStatus("pages.contact.title", block, ok)).toBe("approved");
    expect(blockStatus("pages.contact.title", { ...block, text: "Contact HEBS" }, ok)).toBe("provisional");
    const later = [...ok, decided("pages.contact.title", { decision: "revision-required" })];
    expect(wordingApproved("pages.contact.title", "Contact us", later)).toBe(false);
  });

  it("a block approval approves each line in its exact wording only", () => {
    const b = approvalBlocks(signoffItems(PRE_LAUNCH)).find((x) => x.id === "owner-home-welcome")!;
    const rec = [decided(`block:${b.id}`, { texts: b.texts })];
    for (const [k, t] of Object.entries(b.texts)) {
      expect(wordingApproved(k, t, rec)).toBe(true);
      expect(wordingApproved(k, `${t} (changed)`, rec)).toBe(false);
    }
  });

  it("the homepage copy is approved only when every listed line is", () => {
    expect(homeCopyStatus(PRE_LAUNCH)).toBe("provisional");
    expect(homeCopyStatus()).toBe("approved");
    const all = homeCopyBlocks().filter((b) => !b.directive).map((b) => decided(b.key, { text: b.text }));
    expect(homeCopyStatus(all)).toBe("approved");
    expect(homeCopyStatus(all.slice(1))).toBe("provisional");
    expect(HOME.hero.kicker).toBe("HEBS Lagos 2027");
  });

  it("the launch gate counts layout wording on each page", () => {
    for (const p of SITE_PAGES) {
      const layout = layoutStatuses(p.id);
      expect(layout.length, p.id).toBeGreaterThan(0);
      expect(pageStatuses(p.id).length, p.id).toBeGreaterThanOrEqual(layout.length);
    }
  });
});

describe("venue wording", () => {
  it("keeps the Atlantic location without placing HEBS on the beach", () => {
    const all = [...contentRegister().map((e) => e.text), ...homeCopyBlocks().map((b) => b.text), ...LAYOUT_COPY.map((s) => s.text)];
    for (const t of all) expect(t).not.toMatch(/beachfront|on the beach/i);
  });
});

describe("media", () => {
  it("records the event owner's approval of the selected website media", () => {
    const m = mediaRecords();
    for (const id of ["house-of-snapp", "vmm-summit"] as const) {
      const r = m.find((x) => x.id === id)!;
      expect(r.state, id).toBe("Approved by the event owner");
      expect(r.basis).toMatch(/Mrs\. Shuler/);
    }
  });

  it("keeps restrictions only where there is evidence", () => {
    const m = mediaRecords();
    expect(m.find((x) => x.id === "vmm-preparty")?.basis).toMatch(/disputed/);
    expect(m.find((x) => x.id === "njs-concept")?.state).toBe("Restricted");
    for (const a of REVIEW_ASSETS.filter((x) => x.collection === "house-of-snapp")) expect(a.restricted, a.id).toBeUndefined();
  });

  it("does not block a launch for paperwork; only restricted media or files still in the review folder", () => {
    const b = launchBlockers({ config: { ...OPEN, pages: ["home", "tickets", "gallery"] }, statuses: ["approved"], mediaReleased: false }).map((x) => x.id);
    expect(b).not.toContain("media-restricted-home");
    expect(b).not.toContain("media-restricted-gallery");
    expect(b).toContain("media-release-gallery");
    expect(b.join(" ")).not.toMatch(/terms|licence/);
  });
});

describe("launch readiness", () => {
  it("classifies every page, and the smallest launch is the homepage and Tickets", () => {
    for (const p of SITE_PAGES) expect(PAGE_KIND[p.id]).toBeDefined();
    expect(FIRST_LAUNCH).toEqual(["home", "tickets"]);
  });

  it("Tickets says sales are open only with prices and payment approved (W-1 PR-2, Lex (owner), 1 Dec 2026)", () => {
    expect(TICKET_SALES).toMatchObject({ prices: true, payment: true });
    // The older portal route stays closed: the 2026 live portal is never a 2027 ticket link.
    expect(portalLink("tickets", "production")).toBeNull();
    const html = renderToStaticMarkup(createElement(TicketsPage, { environment: "preview", notes: "inline" }));
    expect(html).not.toMatch(/Buy tickets|Book now|Checkout|Add to cart|Pay now/i);
    expect(html).toMatch(/payment is by bank transfer in naira/);
  });
});

describe("review page", () => {
  it("is never served on production, even with every page launched", () => {
    expect(isWithheld("/2027/review", "production", ["approved"], { config: OPEN, reviewMedia: {} })).toBe(true);
    expect(isWithheld("/2027/review", "preview", ["approved", "provisional"])).toBe(false);
  });

  it("renders the three categories and block decisions, with no form submission", async () => {
    const { default: Page } = await import("../app/(edition)/2027/review/page");
    const html = renderToStaticMarkup(createElement(Page));
    for (const t of ["Content sign-off", "A. Routine wording Veridion verifies", "B. Substantive wording", "C. Waiting on an outstanding decision",
      "Launch readiness by page", "Approved", "Revision required", "Pending decision", "Approved by the event owner"]) {
      expect(html).toContain(t);
    }
    expect(html).not.toMatch(/<form|action=/);
    expect(html).not.toMatch(/drive\.google|_vercel_share/);
  });
});
