import type { Metadata } from "next";
import { ArrowRight, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { RfqForm } from "@/components/forms/rfq-form";
import { rfqServiceBySlug, rfqServiceOptions, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Tell SraSphere about your project — custom software, websites, web and mobile apps, automation, design or cloud. Get a clear, considered response with a quote.",
};

type RfqPageProps = {
  searchParams: { service?: string };
};

export default function RequestQuotePage({ searchParams }: RfqPageProps) {
  const requested = searchParams.service ? rfqServiceBySlug[searchParams.service] : undefined;
  const defaultService = rfqServiceOptions.find((option) => option === requested);

  return (
    <>
      <section className="bg-[#0B1320] px-4 py-14 text-white sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">Request a quote</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Tell us about your project.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Share a few details about what you are building or improving. We review every request personally and
            reply with clear, practical next steps.
          </p>
          <ul className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
            {[
              { icon: Clock, label: "Reply within 1–2 business days" },
              { icon: ShieldCheck, label: "Your details stay private" },
              { icon: Sparkles, label: "No obligation, honest advice" },
            ].map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-medium text-slate-200"
              >
                <Icon aria-hidden="true" size={16} className="shrink-0 text-blue-300" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.3fr_0.7fr] lg:gap-12 lg:px-8">
          <div>
            <div className="mb-5">
              <h2 className="text-xl font-semibold">Project details</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Fields marked * are required. The more context you share, the more useful our first reply can be.
              </p>
            </div>
            <RfqForm defaultService={defaultService} />
          </div>

          <aside className="h-fit space-y-4 lg:sticky lg:top-28">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-semibold">What happens next</h2>
              <ol className="mt-4 space-y-4">
                {[
                  ["Review", "We read your request and check we understand the goal."],
                  ["Clarify", "We may ask a few short questions by email or call."],
                  ["Quote", "You receive a clear scope, timeline and price."],
                ].map(([title, description], index) => (
                  <li key={title} className="flex gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#E6F0FF] text-xs font-bold text-blue-700">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{title}</p>
                      <p className="mt-0.5 text-sm leading-6 text-slate-600">{description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-semibold">Prefer email?</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Send your project details straight to us instead.
              </p>
              <a
                href={`mailto:${siteConfig.links.email}`}
                className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
              >
                {siteConfig.links.email} <ArrowRight aria-hidden="true" size={15} />
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
