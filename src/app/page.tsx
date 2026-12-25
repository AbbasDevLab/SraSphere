import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Cloud,
  Code2,
  Globe2,
  HeartPulse,
  LayoutDashboard,
  ShoppingBag,
  Smartphone,
  Store,
  Workflow,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { featuredProject, processSteps, services } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Digital Solutions Studio for Growing Businesses",
  description: siteConfig.description,
};

const principles = [
  {
    number: "01",
    title: "Business-first thinking",
    description: "We begin with your goals and challenges, not a predetermined technology stack.",
  },
  {
    number: "02",
    title: "Practical solutions",
    description: "The right-sized approach for the problem, your team and the way you work.",
  },
  {
    number: "03",
    title: "Long-term growth",
    description: "Thoughtful foundations that can adapt as your business and needs change.",
  },
];

const industries = [
  { title: "Healthcare & clinics", description: "Make information and appointment journeys clearer.", icon: HeartPulse },
  { title: "Retail & trading", description: "Bring sales, stock and reporting into one place.", icon: Store },
  { title: "Real estate", description: "Present properties and connect enquiries with your team.", icon: Building2 },
  { title: "E-commerce", description: "Create a considered online shopping experience.", icon: ShoppingBag },
  { title: "Professional services", description: "Help clients understand your expertise and get in touch.", icon: BriefcaseBusiness },
  { title: "Growing businesses", description: "Connect useful technology with the way your business works.", icon: Workflow },
];

const serviceIcons = {
  "custom-software": Code2,
  website: Globe2,
  "web-app": LayoutDashboard,
  mobile: Smartphone,
  automation: Workflow,
  uiux: BriefcaseBusiness,
  cloud: Cloud,
};

const reasons = [
  "Solutions shaped around your business requirements.",
  "Modern, responsive experiences built for real people.",
  "Practical technology with room to scale.",
  "Clear communication from discovery to delivery.",
  "A focus on usability and meaningful business outcomes.",
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#0B1320] text-white">
        <div aria-hidden="true" className="hero-grid absolute inset-0 opacity-30" />
        <div aria-hidden="true" className="absolute -right-36 -top-56 h-[35rem] w-[35rem] rounded-full bg-blue-600/20 blur-[100px]" />
        <div className="relative mx-auto grid min-h-0 w-full max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:min-h-[570px] lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
          <div className="relative z-10 max-w-2xl">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/25 bg-blue-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
              SraSphere — Digital Solutions Studio
            </p>
            <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.6rem]">
              Turning Ideas Into{" "}
              <span className="bg-gradient-to-r from-blue-300 to-cyan-200 bg-clip-text text-transparent">
                Digital Solutions.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              We design and develop digital experiences, custom software and intelligent business solutions that
              help businesses operate smarter and grow faster.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/request-a-quote" className="gap-2">
                Start Your Project <ArrowRight aria-hidden="true" size={16} />
              </ButtonLink>
              <ButtonLink
                href="/services"
                variant="secondary"
                className="border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10"
              >
                Explore Our Services
              </ButtonLink>
            </div>
            <p className="mt-9 text-xs font-medium uppercase tracking-[0.2em] text-slate-400">{siteConfig.tagline}</p>
          </div>

          <div className="relative mx-auto flex aspect-square w-full max-w-[440px] items-center justify-center">
            <div aria-hidden="true" className="absolute inset-[8%] rounded-full border border-blue-300/15" />
            <div aria-hidden="true" className="absolute inset-[18%] rounded-full border border-cyan-200/10" />
            <div aria-hidden="true" className="absolute inset-[3%] rounded-full bg-blue-500/10 blur-3xl" />
            <div className="relative aspect-square w-[72%] overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_30px_100px_rgba(37,99,235,0.22)]">
              <Image
                src="/brand/Glossy_Blue_S-Wave_Logo.png"
                alt="SraSphere blue wave monogram"
                fill
                priority
                sizes="(max-width: 1024px) 72vw, 320px"
                className="object-contain"
              />
            </div>
            <div className="absolute left-[2%] top-[25%] rounded-2xl border border-white/10 bg-[#111f33]/90 px-4 py-3 shadow-xl backdrop-blur">
              <p className="text-[10px] uppercase tracking-[0.16em] text-blue-200">Digital presence</p>
              <p className="mt-1 text-sm font-medium text-white">Made for people</p>
            </div>
            <div className="absolute bottom-[18%] right-0 rounded-2xl border border-white/10 bg-[#111f33]/90 px-4 py-3 shadow-xl backdrop-blur">
              <p className="text-[10px] uppercase tracking-[0.16em] text-cyan-200">Business systems</p>
              <p className="mt-1 text-sm font-medium text-white">Built to work</p>
            </div>
            <span aria-hidden="true" className="absolute right-[13%] top-[10%] h-2.5 w-2.5 rounded-full bg-cyan-200 shadow-[0_0_20px_#67e8f9]" />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-8">
          <div>
            <p className="section-eyebrow">A better way to build</p>
            <h2 className="mt-4 max-w-lg text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Technology That Works for Your Business.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
              Every business has different challenges. We bring together technology, strategy and practical execution
              to make everyday operations simpler and digital growth more achievable.
            </p>
            <LinkArrow href="/about" label="Get to know us" />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {principles.map((principle) => (
              <article key={principle.number} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <span className="text-xs font-semibold tracking-[0.16em] text-blue-600">{principle.number}</span>
                <h3 className="mt-8 text-base font-semibold">{principle.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{principle.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="section-eyebrow">What we do</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Solutions Designed Around Your Business.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
                From a stronger online presence to connected business tools, get the right support for your next step.
              </p>
            </div>
            <LinkArrow href="/services" label="Explore all services" />
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = serviceIcons[service.icon];

              return (
                <article
                  key={service.slug}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-700">
                      <Icon aria-hidden="true" size={21} />
                    </span>
                    <span className="text-xs font-semibold tracking-widest text-slate-400">{service.number}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold">{service.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{service.shortDescription}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
                    >
                      Explore Solutions <ArrowRight aria-hidden="true" size={15} />
                    </Link>
                    <Link
                      href={`/request-a-quote?service=${service.slug}`}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-slate-800 hover:text-blue-700"
                    >
                      Discuss Your Project <ArrowRight aria-hidden="true" size={15} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#0B1320] py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">Why SraSphere</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              More than technology. A better way forward.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              The best solution starts with understanding what it needs to do for your business.
            </p>
          </div>
          <ul className="divide-y divide-white/10">
            {reasons.map((reason, index) => (
              <li key={reason} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                <span className="pt-0.5 text-xs font-bold tracking-widest text-blue-300">0{index + 1}</span>
                <span className="text-sm leading-6 text-slate-200 sm:text-base">{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="section-eyebrow">Who we work with</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Technology for the way you work.</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              We shape each engagement around the people, services and processes behind the business.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map(({ title, description, icon: Icon }) => (
              <article key={title} className="flex gap-4 rounded-2xl border border-slate-200 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#E6F0FF] text-blue-700">
                  <Icon aria-hidden="true" size={20} />
                </span>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="section-eyebrow">Featured project</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Work that shows how we think.</h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
                A closer look at how we approach real business problems with practical software.
              </p>
            </div>
            <LinkArrow href="/work" label="View our work" />
          </div>
          <article className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="grid lg:grid-cols-[1fr_1.2fr]">
              <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-[#0B1320] p-8">
                <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(37,99,235,0.36),transparent_48%)]" />
                <ProjectVisual />
              </div>
              <div className="p-6 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                  {featuredProject.type}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">{featuredProject.name}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">{featuredProject.description}</p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {featuredProject.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2 text-sm leading-6 text-slate-700">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                      {area}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href={`/work/${featuredProject.slug}`} className="gap-2">
                    View project <ArrowRight aria-hidden="true" size={15} />
                  </ButtonLink>
                  <ButtonLink
                    href={`/request-a-quote?service=custom-software-development`}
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

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="section-eyebrow">A clear process</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              From idea to delivered solution.
            </h2>
          </div>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step) => (
              <li key={step.number} className="border-t-2 border-blue-100 pt-5">
                <p className="text-sm font-bold tracking-widest text-blue-600">{step.number}</p>
                <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 overflow-hidden rounded-[2rem] bg-[#0B1320] px-6 py-10 text-white sm:px-10 sm:py-14 lg:flex-row lg:items-center lg:px-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">Let&apos;s talk</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Have an Idea? Let&apos;s Build It.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              Tell us what you want to achieve and we&apos;ll help you find the right digital solution.
            </p>
          </div>
          <ButtonLink href="/request-a-quote" className="shrink-0 gap-2 self-start lg:self-auto">
            Request a Quote <ArrowRight aria-hidden="true" size={16} />
          </ButtonLink>
        </div>
      </section>
    </>
  );
}

function LinkArrow({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900">
      {label} <ArrowDownRight aria-hidden="true" size={16} />
    </Link>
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
