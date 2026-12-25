import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { featuredProject } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Global CNC Traders: a custom business management solution built by SraSphere to streamline daily operations, sales, inventory and business reporting.",
};

export default function WorkPage() {
  return (
    <>
      <section className="bg-[#0B1320] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">Our work</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Real solutions for real businesses.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            We take on projects where good software makes a daily, measurable difference to how a business runs.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="grid lg:grid-cols-[1fr_1.2fr]">
              <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-[#0B1320] p-8">
                <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(37,99,235,0.36),transparent_48%)]" />
                <ProjectVisual />
              </div>
              <div className="p-6 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                  {featuredProject.type}
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight">{featuredProject.name}</h2>
                <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                  {featuredProject.description}
                </p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {featuredProject.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2 text-sm leading-6 text-slate-700">
                      <Check aria-hidden="true" size={16} className="mt-1 shrink-0 text-blue-600" />
                      {area}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href={`/work/${featuredProject.slug}`} className="gap-2">
                    View project <ArrowRight aria-hidden="true" size={15} />
                  </ButtonLink>
                  <ButtonLink
                    href="/request-a-quote?service=custom-software-development"
                    variant="secondary"
                    className="border-slate-300 bg-white text-slate-800 hover:border-blue-300 hover:text-blue-700"
                  >
                    Discuss a similar project
                  </ButtonLink>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 rounded-3xl bg-[#E6F0FF] p-7 sm:p-10 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-semibold">Have a business challenge to solve?</h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">Let&apos;s explore the right solution together.</p>
          </div>
          <ButtonLink href="/request-a-quote" className="gap-2">
            Request a Quote <ArrowRight aria-hidden="true" size={16} />
          </ButtonLink>
        </div>
      </section>
    </>
  );
}

function ProjectVisual() {
  return (
    <div className="relative w-full max-w-[330px] rounded-xl border border-white/15 bg-slate-900/80 p-4 shadow-2xl">
      <div className="flex items-center justify-between">
        <span className="h-2 w-24 rounded bg-white/40" />
        <span className="rounded-full bg-blue-400/20 px-2 py-1 text-[9px] text-blue-200">LIVE SYSTEM</span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {["Sales", "Stock", "Reports"].map((label) => (
          <div key={label} className="rounded-md bg-white/[0.06] p-2">
            <span className="block h-1.5 w-8 rounded bg-blue-200/60" />
            <span className="mt-2 block text-[9px] text-slate-300">{label}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex h-20 items-end gap-2 rounded-lg bg-white/[0.04] px-4 pt-3">
        {[42, 61, 48, 78, 57, 88, 69, 94].map((height, index) => (
          <div
            key={index}
            style={{ height: `${height}%` }}
            className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-700 to-cyan-300/80"
          />
        ))}
      </div>
    </div>
  );
}
