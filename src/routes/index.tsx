import { createFileRoute } from "@tanstack/react-router";
import {
  Brain,
  Workflow,
  Bot,
  Cloud,
  Code2,
  Database,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Phone,
  Download,
  ExternalLink,
  MessageSquare,
  Sparkles,
  Cog,
  ShieldCheck,
  Cpu,
  Network,
  TrendingUp,
} from "lucide-react";

// Official Microsoft Azure logo (simplified SVG)
const AzureIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 96 96"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="azureGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#0078D4" />
        <stop offset="100%" stopColor="#5EA0EF" />
      </linearGradient>
    </defs>
    <path
      fill="url(#azureGrad)"
      d="M33.34 6.34h25.36L32.4 84.77a4 4 0 0 1-3.79 2.72H8.87a4 4 0 0 1-3.79-5.28L29.55 9.06a4 4 0 0 1 3.79-2.72z"
    />
    <path
      fill="#0078D4"
      d="M70.13 59.41H29.92a1.85 1.85 0 0 0-1.26 3.2l25.83 24.1a4.03 4.03 0 0 0 2.75 1.08h22.78z"
    />
    <path
      fill="url(#azureGrad)"
      d="M66.46 9.06a4 4 0 0 0-3.78-2.72H33.64a4 4 0 0 1 3.78 2.72l24.47 73.15a4 4 0 0 1-3.78 5.28h29.04a4 4 0 0 0 3.78-5.28z"
    />
  </svg>
);
import { Nav } from "@/components/Nav";
import { Section } from "@/components/Section";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alen Blekic — AI Automation Engineer & IT-Drifttekniker" },
      {
        name: "description",
        content:
          "Portfolio och CV för Alen Blekic — AI Automation Engineer i Sverige med expertis inom Voiceflow, Make.com, API-integrationer och Azure AI.",
      },
      {
        name: "keywords",
        content:
          "AI Automation Engineer, AI Automation Sverige, Workflow Automation, Voiceflow Developer, Make.com Automation, AI Engineer Sverige, Azure AI, Automation Engineer Sverige",
      },
      { property: "og:title", content: "Alen Blekic — AI Automation Engineer" },
      {
        property: "og:description",
        content:
          "AI-drivna automatiseringslösningar, workflow-design och API-integrationer. Voiceflow · Make.com · Azure.",
      },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Alen Blekic",
          jobTitle: "AI Automation Engineer & IT-Drifttekniker",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Helsingborg",
            addressCountry: "SE",
          },
          email: "alenblekic2@gmail.com",
          telephone: "+46706958839",
          knowsAbout: [
            "AI Automation",
            "Voiceflow",
            "Make.com",
            "API Integrations",
            "Azure AI",
            "Workflow Automation",
          ],
        }),
      },
    ],
  }),
  component: Home,
});

const skillGroups = [
  {
    icon: Brain,
    title: "AI & Automation",
    items: [
      "AI Workflow Design",
      "Prompt Engineering",
      "Conversational AI",
      "LLM Workflows",
      "AI Orchestration",
      "Automation Architecture",
    ],
  },
  {
    icon: Bot,
    title: "Verktyg & Plattformar",
    items: ["Voiceflow", "Make.com", "Lovable", "Bolt", "ChatGPT"],
  },
  {
    icon: Database,
    title: "API & Data",
    items: [
      "API-Integrationer",
      "Datarouting",
      "Strukturerade Dataflöden",
      "Workflow Automation",
    ],
  },
  {
    icon: Cloud,
    title: "Moln & Infrastruktur",
    items: ["Microsoft Azure", "Windows Server", "Active Directory"],
  },
];

const projects = [
  {
    icon: MessageSquare,
    title: "X-Zero Customer Support Agent",
    href: "https://creator.voiceflow.com/share/6a1f01a0cfbb4b00566b1cea/development",
    description:
      "AI-driven kundsupportagent som automatiserar kunddialoger, hanterar beställningsfrågor, supportärenden, returer och produktrelaterade frågor. Fokus på användarvänlighet, effektivitet och minskat manuellt arbete.",
    tech: ["Voiceflow", "Make.com", "Airtable", "AI Automation"],
  },
  {
    icon: Sparkles,
    title: "AI Perfume Recommendation Agent",
    href: "https://creator.voiceflow.com/share/6a1f086cbb5c0bcf3d67d4d9/development",
    description:
      "AI-baserad rekommendationsagent som analyserar användarens preferenser och föreslår parfymer baserat på scenarier som vardag, dejtkväll eller fest. Personalisering och förbättrad kundupplevelse i fokus.",
    tech: ["Voiceflow", "Make.com", "API-integrationer", "AI Recommendations"],
  },
  {
    icon: Workflow,
    title: "Voiceflow Lead Capture & Automation Agent",
    href: null,
    description:
      "Conversational AI-agent för strukturerad leadinsamling och automatiserad datainsamling. Validerar information och skickar data vidare genom automatiserade arbetsflöden för uppföljning.",
    tech: ["Voiceflow", "Make.com", "Workflow Automation", "API-integrationer"],
  },
];

const learning = [
  { icon: AzureIcon, label: "Azure AI Services", azure: true },
  { icon: AzureIcon, label: "Azure AI Fundamentals", azure: true },
  { icon: Cpu, label: "AI Automation Architecture" },
  { icon: Network, label: "Workflow Orchestration" },
  { icon: Bot, label: "LLM-baserade system" },
  { icon: TrendingUp, label: "Skalbara automationslösningar" },
];

const highlights = [
  "AI Automation",
  "Workflow Design",
  "Voiceflow",
  "Make.com",
  "API-integrationer",
  "Azure",
];

function Home() {
  return (
    <div id="top" className="relative min-h-screen">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden pt-40 pb-24">
        <div className="absolute inset-0 grid-bg pointer-events-none" />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-xs text-muted-foreground">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground/60 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-foreground" />
              </span>
              Tillgänglig för uppdrag · Helsingborg, Sverige
            </div>

            <h1 className="mt-8 text-5xl md:text-7xl font-semibold tracking-tight text-gradient max-w-4xl">
              Alen Blekic
            </h1>
            <p className="mt-4 text-xl md:text-2xl text-muted-foreground font-display tracking-tight">
              AI Automation Engineer & IT-Drifttekniker
            </p>
            <p className="mt-8 max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground">
              Jag bygger AI-drivna automatiseringslösningar som effektiviserar
              processer, förbättrar kundupplevelser och skapar skalbara
              arbetsflöden.
            </p>

            <ul className="mt-10 flex flex-wrap gap-2">
              {highlights.map((h) => (
                <li
                  key={h}
                  className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-muted-foreground transition-all duration-[350ms] ease-out hover:scale-[1.06] hover:-rotate-[2deg] hover:border-foreground/25 hover:bg-surface-elevated hover:text-foreground hover:shadow-[0_0_24px_-4px_rgba(255,255,255,0.12),0_8px_16px_-4px_rgba(0,0,0,0.35)] cursor-default will-change-transform"
                >
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Om mig */}
      <Section
        id="om-mig"
        eyebrow="Om mig"
        title="Teknisk specialist inom AI-drivna arbetsflöden"
      >
        <div className="grid gap-6 md:grid-cols-3">
          <div className="card-elevated hover-lift rounded-2xl p-7 md:col-span-2">
            <p className="text-foreground/90 leading-relaxed">
              Motiverad och snabblärd teknisk specialist med erfarenhet av att
              bygga modulära AI-assisterade workflows och automatiserade
              processer med <span className="text-foreground">Voiceflow</span>,{" "}
              <span className="text-foreground">Make</span>,{" "}
              <span className="text-foreground">Bolt</span>,{" "}
              <span className="text-foreground">Lovable</span> och{" "}
              <span className="text-foreground">ChatGPT</span>.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Erfarenhet av API-integrationer, strukturerade dataflöden och
              AI-drivna automationslösningar. Utvecklar aktivt min kompetens
              inom Azure AI Services och Azure AI Fundamentals med fokus på
              framtidens intelligenta system.
            </p>
          </div>
          <div className="card-elevated hover-lift rounded-2xl p-7">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Styrkor
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                "Problemlösning",
                "Struktur & noggrannhet",
                "Processoptimering",
                "Teknisk förståelse",
                "Arbete i högt tempo",
              ].map((s) => (
                <li key={s} className="flex items-center gap-2 text-foreground/90">
                  <span className="h-1 w-1 rounded-full bg-accent" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Kompetenser */}
      <Section
        id="kompetenser"
        eyebrow="Kompetenser"
        title="Teknisk stack & expertis"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map(({ icon: Icon, title, items }) => (
            <div
              key={title}
              className="card-elevated hover-lift rounded-2xl p-6"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface-elevated">
                <Icon className="h-5 w-5 text-foreground" strokeWidth={1.5} />
              </div>
              <h3 className="mt-5 text-base font-semibold">{title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {items.map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Projekt */}
      <Section
        id="projekt"
        eyebrow="Projekt"
        title="Utvalda AI-automationer"
        description="Conversational AI, rekommendationssystem och workflow-orkestrering byggda för verkliga affärsscenarier."
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(({ icon: Icon, title, href, description, tech }) => (
            <article
              key={title}
              className="card-elevated hover-lift group relative flex flex-col rounded-2xl p-7"
            >
              <div className="flex items-start justify-between">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-elevated">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                {href && (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`Öppna ${title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition group-hover:text-foreground group-hover:border-foreground/30"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
              <h3 className="mt-6 text-lg font-semibold tracking-tight">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-md border border-border bg-surface px-2 py-1 text-[11px] text-muted-foreground"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              {href && (
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-foreground/90 hover:text-foreground"
                >
                  Visa demo <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </article>
          ))}
        </div>
      </Section>

      {/* Utbildning */}
      <Section id="utbildning" eyebrow="Utbildning" title="Akademisk bakgrund">
        <div className="card-elevated hover-lift rounded-2xl p-7 max-w-3xl">
          <div className="flex items-start gap-4">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-elevated">
              <GraduationCap className="h-5 w-5" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold">IT-Drifttekniker</h3>
                <span className="text-xs text-muted-foreground">2022 – 2025</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Kristianstad University
              </p>
              <div className="mt-5">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Kurser
                </p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2 text-sm text-foreground/90">
                  {[
                    "Infrastrukturella serversystem",
                    "Nätverksteknik",
                    "Säkerhet",
                    "Molnbaserade tjänster (Azure)",
                  ].map((k) => (
                    <li key={k} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-accent" />
                      {k}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Kompetensutveckling */}
      <Section
        id="kompetensutveckling"
        eyebrow="Pågående lärande"
        title="Kompetensutveckling & framtidens system"
        description="Aktiv specialisering inom Azure AI och skalbara automationsarkitekturer."
      >
        <div className="flex flex-wrap gap-3">
          {learning.map(({ icon: Icon, label, azure }) => (
            <div
              key={label}
              className="card-elevated hover-lift inline-flex items-center gap-2.5 rounded-full border border-border bg-surface-elevated/60 pl-3 pr-5 py-2.5 transition-all duration-300 ease-out hover:-translate-y-0.5"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-background/60">
                <Icon
                  className={`h-4 w-4 ${azure ? "" : "text-foreground/80"}`}
                  strokeWidth={1.75}
                />
              </span>
              <span className="text-sm font-medium tracking-tight">{label}</span>
            </div>
          ))}
        </div>

        <div className="mt-10 card-elevated hover-lift rounded-2xl p-7 max-w-3xl">
          <div className="flex items-center gap-3">
            <Languages className="h-5 w-5 text-muted-foreground" strokeWidth={1.5} />
            <h3 className="text-base font-semibold">Språk</h3>
          </div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3 text-sm">
            {[
              { l: "Svenska", v: "Modersmål" },
              { l: "Engelska", v: "Flytande" },
              { l: "Bosniska", v: "Flytande" },
            ].map((x) => (
              <li key={x.l} className="rounded-lg border border-border bg-surface px-4 py-3">
                <p className="font-medium text-foreground">{x.l}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{x.v}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Kontakt */}
      <Section
        id="kontakt"
        eyebrow="Kontakt"
        title="Öppen för uppdrag och samarbeten kring AI-automation."
        description=""
      >
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            { icon: Mail, label: "E-post", value: "alenblekic2@gmail.com", href: "mailto:alenblekic2@gmail.com" },
            { icon: Phone, label: "Telefon", value: "+46 706 95 88 39", href: "tel:+46706958839" },
            { icon: MapPin, label: "Plats", value: "Helsingborg, Sverige", href: null },
          ].map(({ icon: Icon, label, value, href }) => {
            const inner = (
              <div className="card-elevated hover-lift h-full rounded-2xl p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface-elevated">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <p className="mt-5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {label}
                </p>
                <p className="mt-1 text-sm font-medium text-foreground break-all">
                  {value}
                </p>
              </div>
            );
            return href ? (
              <a key={label} href={href} className="block">
                {inner}
              </a>
            ) : (
              <div key={label}>{inner}</div>
            );
          })}
        </div>
      </Section>

      {/* Ladda ner CV */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="card-elevated hover-lift relative overflow-hidden rounded-3xl p-10 md:p-14 text-center">
          <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />
          <div className="relative">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Ladda ner CV
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-gradient">
              Hela mitt CV som PDF
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-muted-foreground">
              Ladda ner en komplett version av mitt CV för enkel delning med
              rekryterare och team.
            </p>
            <a
              href="/Alen_Blekic_CV.pdf"
              download
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:bg-foreground/90"
            >
              <Download className="h-4 w-4" />
              Ladda ner CV (PDF)
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Alen Blekic. Alla rättigheter förbehållna.</p>
          <p className="flex items-center gap-2">
            <Code2 className="h-3.5 w-3.5" /> Byggd med fokus på AI-automation
          </p>
        </div>
      </footer>
    </div>
  );
}
