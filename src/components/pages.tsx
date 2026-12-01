import Link from "next/link";
import Image from "next/image";
import { content } from "@/content";
import { href, type Locale, type PageKey } from "@/lib/routes";
import { site } from "@/lib/config";
import { Workflow } from "./workflow";
import { AuditForm } from "./audit-form";
import { TrackedLink } from "./analytics";
import { HeroVideo } from "./hero-video";

const heroVideoCopy = {
  en: {
    play: "Play background video",
    pause: "Pause background video",
    home: "Home",
  },
  pt: {
    play: "Reproduzir vídeo de fundo",
    pause: "Pausar vídeo de fundo",
    home: "Início",
  },
  es: {
    play: "Reproducir vídeo de fondo",
    pause: "Pausar vídeo de fondo",
    home: "Inicio",
  },
};
function SectionTitle({ label, title }: { label: string; title: string }) {
  return (
    <div className="section-heading" data-section-motion>
      <p className="eyebrow">{label.replace(/^\d+ \/ /, "")}</p>
      <h2>{title.replace("\n", " ")}</h2>
    </div>
  );
}
function CTA({ locale }: { locale: Locale }) {
  const c = content[locale];
  return (
    <section className="cta-section">
      <div className="wrap cta-inner" data-section-motion>
        <div>
          <p className="eyebrow">{c.labels.next}</p>
          <h2>{c.audit.intro}</h2>
        </div>
        <div>
          <Link className="button dark" href={href(locale, "audit")}>
            {c.labels.start}
          </Link>
          <p>{c.labels.noObligation}</p>
        </div>
      </div>
    </section>
  );
}
function ServiceRows({ locale }: { locale: Locale }) {
  const c = content[locale];
  return (
    <div className="service-rows">
      {c.services.map((service) => (
        <Link
          className="service-row"
          data-service={service.key}
          data-section-motion
          key={service.key}
          href={href(locale, service.key)}
        >
          <span className="service-mark" aria-hidden="true" />
          <h3>{service.title}</h3>
          <p>{service.line}</p>
          <span className="service-action">{c.labels.explore}</span>
        </Link>
      ))}
    </div>
  );
}
function Process({ locale }: { locale: Locale }) {
  const c = content[locale];
  return (
    <ol className="process-list">
      {c.process.map((p, i) => (
        <li key={p.title} data-section-motion>
          <span className="process-number">0{i + 1}</span>
          <h3>{p.title}</h3>
          <p>{p.body}</p>
        </li>
      ))}
    </ol>
  );
}
function FAQ({ locale }: { locale: Locale }) {
  const c = content[locale];
  return (
    <section className="section wrap faq">
      <SectionTitle label="FAQ" title={c.labels.faq} />
      <div>
        {c.faq.map((f) => (
          <details key={f.question} data-section-motion>
            <summary>
              {f.question}
              <span aria-hidden="true">+</span>
            </summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
function Industries({
  locale,
  full = false,
}: {
  locale: Locale;
  full?: boolean;
}) {
  const c = content[locale];
  return (
    <div className="industries-list">
      {c.industries.map((x) => (
        <article key={x.name} className="industry" data-section-motion>
          <p className="eyebrow industry-id">{x.phase}</p>
          <h3>{x.name}</h3>
          <p>{x.description}</p>
          {full && (
            <ol className="flow-pills">
              {x.flow.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          )}
        </article>
      ))}
    </div>
  );
}
function Home({ locale }: { locale: Locale }) {
  const c = content[locale];
  return (
    <>
      <section className="cinematic-hero">
        <Image
          className="hero-poster"
          src="/upper-hero-poster.webp"
          alt=""
          fill
          fetchPriority="high"
          loading="eager"
          sizes="100vw"
        />
        <div className="wrap cinematic-inner">
          <div className="hero-copy">
            <p className="eyebrow">{c.pages.home.eyebrow}</p>
            <h1>
              {c.home.headline[0]}
              <span>{c.home.headline[1]}</span>
            </h1>
            <p className="lead">{c.home.intro}</p>
            <div className="hero-actions">
              <Link className="button" href={href(locale, "audit")}>
                {c.nav.audit}
              </Link>
              <Link className="text-link" href={href(locale, "services")}>
                {c.home.secondary}
              </Link>
            </div>
          </div>
          <p className="hero-region">{c.home.top}</p>
        </div>
        <HeroVideo
          play={heroVideoCopy[locale].play}
          pause={heroVideoCopy[locale].pause}
        />
      </section>
      <section className="section wrap capabilities">
        <SectionTitle
          label={c.home.servicesLabel}
          title={c.home.servicesTitle}
        />
        <ServiceRows locale={locale} />
      </section>
      <section className="work-section">
        <div className="wrap work-grid">
          <div>
            <SectionTitle label={c.home.workLabel} title={c.home.workTitle} />
            <p className="lead">{c.home.workIntro}</p>
            <Link className="text-link" href={href(locale, "demo")}>
              {c.labels.viewDemo}
            </Link>
            <p className="caption">{c.work.notice}</p>
          </div>
          <Workflow work={c.work} label={c.labels.demo} />
        </div>
      </section>
      <section className="section wrap">
        <SectionTitle label={c.home.processLabel} title={c.home.processTitle} />
        <Process locale={locale} />
      </section>
      <section className="sector-section">
        <div className="wrap">
          <SectionTitle label={c.home.sectorLabel} title={c.home.sectorTitle} />
          <Industries locale={locale} />
          <Link className="text-link" href={href(locale, "industries")}>
            {c.nav.industries}
          </Link>
        </div>
      </section>
      <FAQ locale={locale} />
      <CTA locale={locale} />
    </>
  );
}
function PageHeading({ locale, page }: { locale: Locale; page: PageKey }) {
  const p = content[locale].pages[page];
  return (
    <div className="page-heading" data-page={page}>
      <div className="wrap">
        <Link className="page-home" href={href(locale, "home")}>
          {heroVideoCopy[locale].home}
        </Link>
        <p className="eyebrow">
          {p.eyebrow.replace(
            /^(?:\d+ \/ |(?:Service|Serviço|Servicio) \d+ \/ )/,
            "",
          )}
        </p>
        <h1>{p.title}</h1>
        <p className="page-description">{p.description}</p>
      </div>
    </div>
  );
}
export function PageContent({
  locale,
  page,
}: {
  locale: Locale;
  page: PageKey;
}) {
  const c = content[locale];
  if (page === "home") return <Home locale={locale} />;
  const service = c.services.find((s) => s.key === page);
  if (service)
    return (
      <>
        <PageHeading locale={locale} page={page} />
        <section className="wrap service-detail">
          <div className="service-lead" data-section-motion>
            <h2>{service.line}</h2>
            <p className="lead">{service.description}</p>
            <Link href={href(locale, "audit")} className="button">
              {c.labels.start}
            </Link>
          </div>
          <div className="deliverables-panel" data-section-motion>
            <p className="eyebrow">{c.labels.included}</p>
            <ol className="deliverables">
              {service.deliverables.map((d, i) => (
                <li key={d}>
                  <span>0{i + 1}</span>
                  {d}
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="service-notes wrap" data-section-motion>
          <div>
            <h2>{c.labels.fit}</h2>
            <p>{service.fit}</p>
          </div>
          <div>
            <h2>{c.labels.scope}</h2>
            <p>{service.note}</p>
          </div>
        </section>
        <section className="section wrap">
          <Link href={href(locale, "services")} className="text-link">
            {c.labels.allServices}
          </Link>
        </section>
        <CTA locale={locale} />
      </>
    );
  if (page === "services")
    return (
      <>
        <PageHeading locale={locale} page={page} />
        <section className="wrap section compact">
          <p className="lead intro-width">{c.home.statementText}</p>
          <ServiceRows locale={locale} />
        </section>
        <section className="wrap section">
          <SectionTitle
            label={c.home.processLabel}
            title={c.home.processTitle}
          />
          <Process locale={locale} />
        </section>
        <FAQ locale={locale} />
        <CTA locale={locale} />
      </>
    );
  if (page === "industries")
    return (
      <>
        <PageHeading locale={locale} page={page} />
        <section className="wrap section compact">
          <Industries locale={locale} full />
        </section>
        <CTA locale={locale} />
      </>
    );
  if (page === "work" || page === "demo")
    return (
      <>
        <PageHeading locale={locale} page={page} />
        <section className="wrap work-grid section compact">
          <div>
            <h2 className="display-medium" data-section-motion>
              {c.work.title}
            </h2>
            <p className="lead">{c.work.body}</p>
            <p className="caption">{c.work.notice}</p>
            {page === "work" ? (
              <Link className="text-link" href={href(locale, "demo")}>
                {c.labels.viewDemo}
              </Link>
            ) : (
              <Link className="text-link" href={href(locale, "work")}>
                {c.labels.back}
              </Link>
            )}
          </div>
          <Workflow work={c.work} label={c.labels.demo} />
        </section>
        <section className="wrap connection-strip" data-section-motion>
          <p>{c.work.summary}</p>
        </section>
        <CTA locale={locale} />
      </>
    );
  if (page === "about")
    return (
      <>
        <PageHeading locale={locale} page={page} />
        <section className="wrap about-grid" data-section-motion>
          <h2>{c.about.intro}</h2>
          <div>
            {c.about.paragraphs.map((p) => (
              <p className="lead" key={p}>
                {p}
              </p>
            ))}
          </div>
        </section>
        <section className="wrap principle-list">
          {c.about.principles.map((p, i) => (
            <article key={p.title} data-section-motion>
              <span className="service-index">0{i + 1}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </section>
        <section className="section wrap">
          <Process locale={locale} />
        </section>
        <CTA locale={locale} />
      </>
    );
  if (page === "audit" || page === "contact")
    return (
      <>
        <PageHeading locale={locale} page={page} />
        <section className="wrap contact-grid">
          <div data-section-motion>
            <h2>{page === "audit" ? c.audit.intro : c.contact.intro}</h2>
            {page === "audit" ? (
              <>
                <ol className="audit-checks">
                  {c.audit.checks.map((x, i) => (
                    <li key={x}>
                      <span>0{i + 1}</span>
                      {x}
                    </li>
                  ))}
                </ol>
                <h3>{c.audit.expectTitle}</h3>
                <p>{c.audit.expect}</p>
                <p className="caption">{c.audit.boundaries}</p>
              </>
            ) : (
              <>
                <p className="lead">{c.contact.note}</p>
                <h3>{c.contact.channels}</h3>
                <TrackedLink
                  href={site.instagram}
                  event="contact_click"
                  className="text-link"
                >
                  Instagram @upper.technology
                </TrackedLink>
                {site.email && (
                  <p>
                    <TrackedLink
                      href={`mailto:${site.email}`}
                      event="contact_click"
                    >
                      {site.email}
                    </TrackedLink>
                  </p>
                )}
                {site.phone && (
                  <p>
                    <TrackedLink
                      href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                      event="contact_click"
                    >
                      {site.phone}
                    </TrackedLink>
                  </p>
                )}
                {site.whatsapp && (
                  <p>
                    <TrackedLink
                      href={`https://wa.me/${site.whatsapp.replace(/\D/g, "")}`}
                      event="contact_click"
                    >
                      WhatsApp
                    </TrackedLink>
                  </p>
                )}
                {site.schedulingUrl && (
                  <p>
                    <TrackedLink
                      href={site.schedulingUrl}
                      event="schedule_click"
                    >
                      {c.labels.next}
                    </TrackedLink>
                  </p>
                )}
                <p className="caption">
                  {c.labels.local}
                  <br />
                  Orlando · Kissimmee · Celebration
                  <br />
                  {c.labels.remote}
                </p>
              </>
            )}
          </div>
          <AuditForm
            locale={locale}
            kind={page}
            copy={c.form}
            services={c.services.map(({ key, title }) => ({ key, title }))}
          />
        </section>
      </>
    );
  return (
    <>
      <PageHeading locale={locale} page={page} />
      <article className="wrap legal">
        <p className="eyebrow">{c.legal.updated}</p>
        {c.legal[page === "privacy" ? "privacy" : "terms"].map((p) => (
          <section key={p.title} data-section-motion>
            <h2>{p.title}</h2>
            <p>{p.body}</p>
          </section>
        ))}
        <Link className="text-link" href={href(locale, "contact")}>
          {c.labels.contactUs}
        </Link>
      </article>
    </>
  );
}
