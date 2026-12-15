import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ReceiptText } from "lucide-react";
import { PageTitle, Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { COMPANY, COMPLIANCE, CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Refunds & Cancellations Policy",
  description:
    "Refunds and Cancellations Policy for Nexoral Systems (nexoral.in) and EdgeBalancer INR plans, operated by ANKAN SAHA.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <Section className="pt-16 sm:pt-20 lg:pt-24">
      <div className="w-full">
        <PageTitle
          title="Refunds &amp; Cancellations Policy"
          description={`Billing, cancellation, and refund terms for ${COMPANY.legalName} (nexoral.in), operated by ANKAN SAHA. Effective ${COMPLIANCE.noticeEffective}.`}
        />
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14 items-start">
        <div className="prose-legal">
          <p>
            This Refunds &amp; Cancellations Policy applies to all software products and paid SaaS
            plans offered on nexoral.in by {COMPANY.legalName}, owned and operated by ANKAN SAHA.
            Paid plans are billed in Indian Rupees (INR, ₹) through authorized payment gateway
            partners such as Cashfree Payments.
          </p>

          <h2>Free &amp; open-source products (₹0)</h2>
          <p>
            Our open-source tools — AxioDB, ContainDB, NexoralDNS, and the EdgeBalancer Free Tier
            — carry a ₹0 charge. No payment is collected for these products, so no refund or
            cancellation billing applies.
          </p>

          <h2>Paid EdgeBalancer subscriptions (₹299/month)</h2>
          <p>
            Paid EdgeBalancer Pro subscriptions (₹299/month) can be cancelled anytime before the
            next billing cycle to stop future renewals. Upon cancellation, your existing access
            remains active through the end of the current paid period with no further charges.
          </p>

          <h2>Refund eligibility (7-day window)</h2>
          <p>
            You are eligible for a full refund in the event of duplicate charges or verified
            service billing errors within 7 days of the transaction date.
          </p>

          <h2>How to request a refund or cancellation</h2>
          <p>
            To request a refund or cancellation, contact ANKAN SAHA at{" "}
            <a href={`mailto:${CONTACT.founder}`}>{CONTACT.founder}</a> with your registered account
            email and payment/order reference ID. Approved refunds are processed back to your
            original payment method within 5–7 business days.
          </p>

          <h2>Governing law</h2>
          <p>
            This policy is governed by the laws of India, with jurisdiction in West Bengal, India.
          </p>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24">
          <div className="glass glass-panel rounded-2xl p-6 border border-black/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
            <div className="flex items-center gap-2 font-mono text-xs text-primary font-semibold uppercase tracking-wider">
              <ReceiptText className="size-4" />
              <span>Billing Summary</span>
            </div>

            <dl className="mt-4 divide-y divide-black/[0.06] text-xs">
              {[
                { term: "Legal Operator", value: "ANKAN SAHA" },
                { term: "Brand", value: "Nexoral Systems (nexoral.in)" },
                { term: "Free / OSS Tools", value: "₹0 (No Charge)" },
                { term: "EdgeBalancer Pro", value: "₹299 / month (INR)" },
                { term: "Refund Window", value: "7 days (billing errors/duplicates)" },
                { term: "Refund Timeline", value: "5–7 business days" },
                { term: "Support Email", value: CONTACT.founder },
              ].map((item) => (
                <div key={item.term} className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-muted-foreground font-mono">{item.term}</dt>
                  <dd className="text-right font-medium text-foreground">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 pt-4 border-t border-black/[0.06]">
              <Button
                className="w-full bg-primary hover:bg-primary/90 text-white font-medium shadow-sm"
                size="sm"
                render={<a href={`mailto:${CONTACT.founder}?subject=Refund%20or%20Cancellation%20Request`} />}
              >
                <span>Request Refund / Help</span>
                <ArrowUpRight className="size-3.5 ml-1" />
              </Button>
            </div>
          </div>

          <div className="glass rounded-xl p-5 border border-black/[0.08]">
            <h3 className="text-xs font-mono font-semibold text-muted-foreground uppercase">
              Related Governance Docs
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/terms" className="text-primary hover:underline flex items-center justify-between">
                  <span>Terms &amp; Conditions</span>
                  <span>→</span>
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-primary hover:underline flex items-center justify-between">
                  <span>Privacy Policy</span>
                  <span>→</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-primary hover:underline flex items-center justify-between">
                  <span>Contact Us</span>
                  <span>→</span>
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </Section>
  );
}
