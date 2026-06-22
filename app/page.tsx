"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Menu, Send, X } from "lucide-react";
import { fastTransition, pageVariants, transition } from "./lib/motion";
import { Reveal, Stagger, StaggerItem } from "./components/Reveal";

type RouteKey = "home" | "products" | "services";
type AppRoute = RouteKey | "contact";

type Layer = {
  title: string;
  kicker: string;
  className: string;
  copy: string;
  device: string;
  metrics: [string, string][];
  points: string[];
};

type PageData = {
  routeClass: string;
  kicker: string;
  title: string;
  copy: string;
  stat: [string, string, string];
  primary: [string, string];
  secondary: [string, string];
  layers: Layer[];
};

const pages: Record<RouteKey, PageData> = {
  home: {
    routeClass: "route-home",
    kicker: "Axiora Layered Reality Interface",
    title: "Technology that feels like paradise.",
    copy: "A premium homepage experience where business complexity dissolves into calm, clarity, automation, and measurable growth. Each layer is a real section, not a flattened image.",
    stat: ["4", "Paradise layers", "Home becomes an immersive executive journey."],
    primary: ["Explore Products", "#products"],
    secondary: ["View Services", "#services"],
    layers: [
      {
        title: "Paradise Gateway",
        kicker: "Layer 01 / Arrival",
        className: "paradise-1",
        copy: "Axiora opens with an atmosphere of relief: a hyper-real gateway where enterprise technology feels calm, guided, and easy to trust.",
        device: "A floating paradise command surface introduces Axiora as the technology partner that converts operational noise into business clarity.",
        metrics: [["2021", "Established"], ["AI + SaaS", "Core positioning"], ["Global", "Delivery ambition"]],
        points: ["Immersive brand arrival", "Premium visual differentiation", "Direct CTA to product discovery", "Real HTML content for SEO"]
      },
      {
        title: "Business Clarity Lagoon",
        kicker: "Layer 02 / Clarity",
        className: "paradise-2",
        copy: "The second layer turns chaos into visibility: workflows, hiring, payments, performance, and decisions are represented as clear executive signals.",
        device: "A transparent operating map shows how Axiora can connect fragmented business processes into one intelligent ecosystem.",
        metrics: [["Workflow", "Visibility"], ["Human", "Approval points"], ["KPI", "Governance"]],
        points: ["Business-first storytelling", "Founder/SME-friendly copy", "Clear operational narrative", "Soft glassmorphic depth"]
      },
      {
        title: "Automation Garden",
        kicker: "Layer 03 / Intelligence",
        className: "paradise-3",
        copy: "AI is shown as silent infrastructure, not hype. The user sees automation working underneath while human approval remains in control.",
        device: "Layered AI agents appear like luminous systems beneath the surface: trained for specific roles, guided by controls, targets, and review gates.",
        metrics: [["AI Assist", "At key points"], ["RAG", "Knowledge updates"], ["Approval", "Major decisions"]],
        points: ["AI without overpromising", "Human-in-the-loop positioning", "Automation confidence", "Future-ready product narrative"]
      },
      {
        title: "Axiora Universe",
        kicker: "Layer 04 / Conversion",
        className: "paradise-4",
        copy: "The final layer becomes a conversion gateway into Products, Services, and Contact. It keeps the paradise mood while turning attention into action.",
        device: "A luminous route selector connects visitors to products, services, and contact pathways without breaking the cinematic experience.",
        metrics: [["Products", "Platform suite"], ["Services", "Execution engine"], ["Contact", "Start now"]],
        points: ["Clear conversion path", "Memorable final scene", "Smooth route transition", "Premium CTA system"]
      }
    ]
  },
  products: {
    routeClass: "route-products",
    kicker: "Product Universe",
    title: "High-end extraterrestrial technology for modern business.",
    copy: "Ten product layers create a cosmic product showroom. Each layer feels like advanced technology, but the content stays business-focused and easy to understand.",
    stat: ["10", "Product layers", "A cinematic suite for AI, SaaS, hiring, payments, creativity, and business intelligence."],
    primary: ["Talk to Axiora", "#contact"],
    secondary: ["View Services", "#services"],
    layers: [
      { title: "Sales & Employee Performance CRM", kicker: "Product 01 / Revenue Control", className: "product-1", copy: "A unified CRM for marketing automation, sales execution, employee performance tracking, and management visibility.", device: "Pipeline intelligence, team scorecards, task controls, revenue signals, and performance heatmaps in one orbital dashboard.", metrics: [["Sales", "Execution"], ["Teams", "Performance"], ["Leads", "Automation"]], points: ["Unified sales visibility", "Employee performance tracking", "Marketing-to-sales workflow", "Management control layer"] },
      { title: "AI Interviewer", kicker: "Product 02 / Hiring Intelligence", className: "product-2", copy: "An autonomous hiring intelligence platform that screens, interviews, evaluates, and recommends candidates with structured analytics.", device: "Candidate orbit map with interview signals, skill confidence, behavioral insights, and recommendation score.", metrics: [["Screening", "Automated"], ["Bias", "Reduced"], ["Hiring", "Faster"]], points: ["Structured candidate evaluation", "Automated interview flow", "Hiring analytics", "Reduced manual workload"] },
      { title: "PayWithEase", kicker: "Product 03 / Payment OS", className: "product-3", copy: "An AI-enabled business payment operating system for SMEs to manage collections, commitments, installments, expenses, and profit visibility.", device: "Payment constellations show receivables, dues, cashflow risk, commitments, and profit direction in one control surface.", metrics: [["Cashflow", "Visibility"], ["SME", "Focused"], ["Profit", "Signals"]], points: ["Collections tracking", "Expense intelligence", "Installment visibility", "Profit-aware dashboard"] },
      { title: "Udyogaa AI", kicker: "Product 04 / Hiring Ecosystem", className: "product-4", copy: "A hiring automation ecosystem designed to remove vendors, fake profiles, and backout uncertainty through AI trust and transparency.", device: "Trust rings validate candidates, employers, skills, and hiring commitments across a transparent talent network.", metrics: [["Trust", "Validation"], ["Hiring", "Transparent"], ["Backouts", "Reduced"]], points: ["Vendor-free hiring vision", "Candidate authenticity signals", "Backout risk reduction", "AI matching foundation"] },
      { title: "Upadi AI", kicker: "Product 05 / Income Ecosystem", className: "product-5", copy: "A zero-unemployment ecosystem vision enabling people to earn through micro-jobs, selling, matching, and AI-supported trust systems.", device: "An income galaxy connects daily opportunities, micro-tasks, sellers, local demand, and trust-matched work.", metrics: [["Micro-jobs", "Daily earning"], ["Matching", "AI aided"], ["Trust", "Ecosystem"]], points: ["Opportunity discovery", "Micro-job matching", "Seller enablement", "Economic inclusion concept"] },
      { title: "AI Personal Assistant", kicker: "Product 06 / Human Support", className: "product-6", copy: "A human-like AI companion concept designed to support, guide, and provide calm assistance in everyday life.", device: "A soft intelligence orb organizes reminders, emotional clarity prompts, personal guidance, and task support.", metrics: [["Assist", "Everyday"], ["Calm", "Guidance"], ["Human", "Tone"]], points: ["Daily support system", "Human-like guidance", "Task organization", "Emotion-aware experience design"] },
      { title: "Hologram AI", kicker: "Product 07 / Spatial Communication", className: "product-7", copy: "Life-sized holographic interaction concept for communication, learning, collaboration, and immersive presentation experiences.", device: "A spatial stage projects avatars, real-time gestures, collaborative objects, and live interaction surfaces.", metrics: [["3D", "Presence"], ["Gesture", "Tracking"], ["Learning", "Immersive"]], points: ["Spatial collaboration", "Life-sized presentation layer", "Real-time interaction concept", "Education and demo use cases"] },
      { title: "Imagine AI", kicker: "Product 08 / Generative Studio", className: "product-8", copy: "A generative AI platform concept that transforms ideas into images, videos, audio, scripts, and creative business assets.", device: "A creation engine converts prompts into visual, audio, script, and campaign modules in a secure creative workspace.", metrics: [["Images", "Generated"], ["Video", "Creation"], ["Scripts", "Instant"]], points: ["Creative asset generation", "Prompt-to-content flow", "Business campaign support", "Secure creation workspace"] },
      { title: "Axiora Pulse", kicker: "Product 09 / Idea Validation", className: "product-9", copy: "An AI-driven platform for entrepreneurs to validate business ideas using market signals, scoring, and investor-ready insight structures.", device: "Market pulse radar maps idea strength, target audience, risks, pricing logic, and investor-readiness.", metrics: [["Ideas", "Validated"], ["Market", "Signals"], ["Investor", "Ready"]], points: ["Business idea validation", "Market-data orientation", "Risk and scorecards", "Founder decision support"] },
      { title: "Axiora Business OS", kicker: "Product 10 / Future Platform", className: "product-10", copy: "A proposed 10th flagship layer: one business operating system connecting CRM, payments, hiring, tasks, performance, approvals, and executive control.", device: "The mothership layer unifies every Axiora product into one operating cockpit for solo proprietors, MSMEs, and growth-stage businesses.", metrics: [["Business", "Operating system"], ["Controls", "User-defined"], ["Automation", "Governed"]], points: ["Unified platform vision", "Cross-product integration", "Human approval gates", "Monthly/quarterly target control"] }
    ]
  },
  services: {
    routeClass: "route-services",
    kicker: "Service Landscape",
    title: "Every service becomes a beautiful part of the growth scenery.",
    copy: "Ten scenic layers convert technical services into a calm transformation journey: consulting, engineering, cloud, data, QA, teams, and managed support.",
    stat: ["10", "Service layers", "A scenic service catalog built around business modernization and scalable delivery."],
    primary: ["Start with Services", "#contact"],
    secondary: ["Explore Products", "#products"],
    layers: [
      { title: "IT Services & Consulting", kicker: "Service 01 / Observatory", className: "service-1", copy: "Strategic consulting aligned with business goals, target architecture, and practical technology roadmaps.", device: "A mountain observatory scans current systems, future architecture, risks, and business-aligned modernization paths.", metrics: [["Consult", "Assess"], ["Roadmap", "Plan"], ["Value", "Align"]], points: ["Business-goal alignment", "Technology assessment", "Architecture roadmap", "Modernization planning"] },
      { title: "Software & Product Development", kicker: "Service 02 / City Bridge", className: "service-2", copy: "Custom web, mobile, SaaS, and enterprise applications engineered for scalability, security, performance, and user experience.", device: "A futuristic bridge connects ideas to production using UX, engineering, cloud-ready architecture, and launch discipline.", metrics: [["Web", "Apps"], ["Mobile", "Apps"], ["SaaS", "Platforms"]], points: ["Custom application development", "Scalable architecture", "UX-focused build", "Enterprise-grade engineering"] },
      { title: "AI & Automation Solutions", kicker: "Service 03 / Intelligence Forest", className: "service-3", copy: "Workflow automation and AI-powered systems that improve operational speed, decision quality, and execution accuracy.", device: "A luminous forest represents trained automation paths, decision assists, workflow triggers, and approval checkpoints.", metrics: [["AI", "Assist"], ["Workflow", "Automate"], ["Speed", "Improve"]], points: ["Workflow automation", "AI decision support", "Operational efficiency", "Human control gates"] },
      { title: "Digital Transformation", kicker: "Service 04 / Sunrise", className: "service-4", copy: "End-to-end modernization of legacy systems, business processes, cloud models, and digital operating methods.", device: "A sunrise skyline transforms legacy roads into cloud-first workflows, connected systems, and modern process design.", metrics: [["Legacy", "Modernize"], ["Cloud", "Adopt"], ["Process", "Redesign"]], points: ["Legacy modernization", "Cloud-first adoption", "Workflow redesign", "Business transformation roadmap"] },
      { title: "SaaS & Platform Engineering", kicker: "Service 05 / Floating Architecture", className: "service-5", copy: "Scalable, multi-tenant SaaS platforms built for reliability, extensibility, global deployment, and continuous innovation.", device: "Floating cloud platforms show tenants, modules, APIs, monitoring, roles, billing, and product scalability.", metrics: [["Multi-tenant", "Ready"], ["Global", "Deploy"], ["Reliable", "Scale"]], points: ["SaaS architecture", "Multi-tenant systems", "Platform extensibility", "Product scalability"] },
      { title: "Cloud & DevOps Services", kicker: "Service 06 / Sky Highway", className: "service-6", copy: "Cloud-native infrastructure, migration, automation pipelines, CI/CD, resilience, and secure deployment operations.", device: "Sky highways route builds, releases, cloud workloads, observability, security, and infrastructure automation.", metrics: [["CI/CD", "Automate"], ["Cloud", "Optimize"], ["Resilience", "Enhance"]], points: ["Cloud migration", "CI/CD pipelines", "Infrastructure automation", "Secure cloud operations"] },
      { title: "Data Engineering & Analytics", kicker: "Service 07 / Crystal River", className: "service-7", copy: "Modern data infrastructure that converts raw data into dashboards, analytics, and actionable decision intelligence.", device: "A crystal river turns raw streams into structured pipelines, business intelligence, dashboards, and executive signals.", metrics: [["Data", "Pipelines"], ["BI", "Dashboards"], ["Insights", "Actionable"]], points: ["Data pipelines", "Analytics platforms", "Dashboard engineering", "Decision intelligence"] },
      { title: "QA & Test Automation", kicker: "Service 08 / Precision Garden", className: "service-8", copy: "Comprehensive quality assurance for reliability, performance, scalability, and confidence across applications and platforms.", device: "A precision garden tests every path, load, edge case, regression, release condition, and user-critical workflow.", metrics: [["QA", "Coverage"], ["Tests", "Automated"], ["Release", "Confidence"]], points: ["Manual and automated QA", "Regression testing", "Performance validation", "Release quality control"] },
      { title: "IT Staffing & Dedicated Teams", kicker: "Service 09 / Talent Valley", className: "service-9", copy: "Flexible engineering talent and dedicated teams that extend capabilities and accelerate delivery.", device: "A connected valley maps roles, skills, delivery pods, governance, communication, and extension of client teams.", metrics: [["Teams", "Dedicated"], ["Talent", "Flexible"], ["Delivery", "Faster"]], points: ["Dedicated developers", "Flexible staffing", "Team extension", "Delivery acceleration"] },
      { title: "Managed IT & Support Services", kicker: "Service 10 / Night Control Center", className: "service-10", copy: "Proactive monitoring and continuous support to maintain system stability, security, uptime, and performance.", device: "A calm control center watches systems, incidents, uptime signals, security health, and support workflows.", metrics: [["Monitor", "Proactive"], ["Support", "Continuous"], ["Stability", "Maintain"]], points: ["System monitoring", "Incident response", "Security and stability", "Continuous support"] }
    ]
  }
};

const navItems: [AppRoute, string][] = [
  ["home", "Home"],
  ["products", "Products"],
  ["services", "Services"],
  ["contact", "Contact Us"]
];

function routeFromHash(): AppRoute {
  if (typeof window === "undefined") return "home";
  const hash = window.location.hash.replace("#", "").toLowerCase();
  return hash === "products" || hash === "services" || hash === "contact" ? hash : "home";
}

export default function Home() {
  const [route, setRoute] = useState<AppRoute>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalLayer, setModalLayer] = useState<{ route: RouteKey; index: number } | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const activePage = route === "contact" ? null : pages[route];
  const modalContent = modalLayer ? pages[modalLayer.route].layers[modalLayer.index] : null;

  useEffect(() => {
    const syncRoute = () => {
      const nextRoute = routeFromHash();
      setRoute(nextRoute);
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    syncRoute();
    window.addEventListener("hashchange", syncRoute);
    return () => window.removeEventListener("hashchange", syncRoute);
  }, []);

  useEffect(() => {
    document.body.className = activePage?.routeClass ?? "route-contact";
    document.title = `Axiora / ${route[0].toUpperCase()}${route.slice(1)} Layered Reality`;
  }, [activePage?.routeClass, route]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openLayer = (pageRoute: RouteKey, index: number) => setModalLayer({ route: pageRoute, index });

  return (
    <>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />

      <Header route={route} menuOpen={menuOpen} isScrolled={isScrolled} setMenuOpen={setMenuOpen} />

      <AnimatePresence>
        {menuOpen ? (
          <m.div
            className="mobile-panel"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={fastTransition}
            aria-hidden={!menuOpen}
          >
            {navItems.map(([key, label]) => (
              <a key={key} href={`#${key}`} className={route === key ? "active" : ""}>
                {label}
              </a>
            ))}
          </m.div>
        ) : null}
      </AnimatePresence>

      <main id="app">
        <AnimatePresence mode="wait">
          {activePage ? (
            <LayeredPage key={route} route={route as RouteKey} page={activePage} onOpenLayer={openLayer} />
          ) : (
            <ContactPage key="contact" />
          )}
        </AnimatePresence>
      </main>

      <Footer />

      <AnimatePresence>
        {modalContent ? (
          <LayerModal layer={modalContent} onClose={() => setModalLayer(null)} />
        ) : null}
      </AnimatePresence>
    </>
  );
}

function Header({
  route,
  menuOpen,
  isScrolled,
  setMenuOpen
}: {
  route: AppRoute;
  menuOpen: boolean;
  isScrolled: boolean;
  setMenuOpen: (open: boolean) => void;
}) {
  return (
    <header className={`site-header ${isScrolled ? "scrolled" : ""}`}>
      <a className="brand" href="#home" aria-label="Axiora Global home">
        <Image
          className="brand-logo"
          src="/axiora-logo.png"
          alt="Axiora Global"
          width={666}
          height={375}
          priority
          sizes="180px"
        />
      </a>
      <nav className="main-nav" aria-label="Primary navigation">
        {navItems.map(([key, label]) => (
          <a key={key} href={`#${key}`} className={route === key ? "active" : key === "contact" ? "nav-cta" : ""}>
            {label}
          </a>
        ))}
      </nav>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
        {menuOpen ? <X size={18} /> : <Menu size={18} />}
      </button>
    </header>
  );
}

function PageShell({
  children,
  className
}: {
  children: React.ReactNode;
  className: string;
}) {
  return (
    <m.section
      className={`page-shell ${className}`}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </m.section>
  );
}

function LayeredPage({
  route,
  page,
  onOpenLayer
}: {
  route: RouteKey;
  page: PageData;
  onOpenLayer: (route: RouteKey, index: number) => void;
}) {
  const stackStyle = useMemo(() => ({ "--count": page.layers.length } as React.CSSProperties), [page.layers.length]);
  const stackRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;

    const panels = Array.from(stack.querySelectorAll<HTMLElement>(".layer-panel"));
    const dots = Array.from(stack.querySelectorAll<HTMLElement>(".stack-dot"));
    const railItems = Array.from(stack.querySelectorAll<HTMLElement>(".slide-rail-item"));
    const max = Math.max(0, panels.length - 1);
    let frame = 0;

    const renderStack = (progress: number) => {
      const virtual = progress * max;
      const active = Math.round(virtual);
      stack.dataset.active = String(active);

      panels.forEach((panel, index) => {
        const delta = index - virtual;
        const abs = Math.abs(delta);
        const scale = clamp(0.72, 1, 1 - abs * 0.046);
        const opacity = clamp(0.28, 0.98, 0.96 - abs * 0.092);
        const rotate = clamp(-7, 7, delta * -1.65);

        panel.style.transform = `translate3d(${delta * 12}px, ${delta * 58}px, ${-abs * 64}px) rotateX(${rotate}deg) scale(${scale})`;
        panel.style.opacity = String(opacity);
        panel.style.zIndex = String(1000 - Math.round(abs * 70) + (index >= active ? 8 : 0));
        panel.style.pointerEvents = index === active ? "auto" : "none";
        panel.classList.toggle("is-active", index === active);
      });

      dots.forEach((dot, index) => dot.classList.toggle("active", index === active));
      railItems.forEach((item, index) => item.classList.toggle("active", index === active));
    };

    const update = () => {
      frame = 0;
      const start = stack.offsetTop;
      const end = stack.offsetTop + stack.offsetHeight - window.innerHeight;
      const progress = end <= start ? 0 : clamp(0, 1, (window.scrollY - start) / (end - start));
      renderStack(progress);
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [route, page.layers.length]);

  const gotoLayer = (index: number) => {
    const stack = stackRef.current;
    if (!stack) return;
    const max = page.layers.length - 1;
    const progress = max === 0 ? 0 : index / max;
    const target = stack.offsetTop + progress * (stack.offsetHeight - window.innerHeight);
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <PageShell className={page.routeClass}>
      <section className="page-intro">
        <div>
          <p className="eyebrow">{page.kicker}</p>
          <h1>{page.title}</h1>
          <p className="lede">{page.copy}</p>
          <div className="action-row">
            <a className="primary-action" href={page.primary[1]}>
              {page.primary[0]} <ArrowRight size={17} />
            </a>
            <a className="secondary-action" href={page.secondary[1]}>
              {page.secondary[0]}
            </a>
          </div>
        </div>
        <aside className="intro-card">
          <strong>{page.stat[0]}</strong>
          <span>
            {page.stat[1]}
            <br />
            {page.stat[2]}
          </span>
        </aside>
      </section>

      <section className="stack-shell" ref={stackRef} style={stackStyle} data-stack data-route={route}>
        <div className="sticky-frame">
          <nav className="slide-rail" aria-label="Slide navigation">
            {page.layers.map((layer, index) => (
              <button
                key={layer.title}
                type="button"
                className="slide-rail-item"
                onClick={() => gotoLayer(index)}
                title={layer.title}
              >
                <span className="slide-rail-num">{String(index + 1).padStart(2, "0")}</span>
                <span className="slide-rail-name">{slideName(layer)}</span>
              </button>
            ))}
          </nav>
          {page.layers.map((layer, index) => (
            <LayerPanel key={layer.title} layer={layer} index={index} onOpen={() => onOpenLayer(route, index)} />
          ))}
          <div className="stack-ui" aria-label="Layer controls">
            {page.layers.map((layer, index) => (
              <button key={layer.title} className="stack-dot" onClick={() => gotoLayer(index)} aria-label={`Go to layer ${index + 1}`} />
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function LayerPanel({ layer, index, onOpen }: { layer: Layer; index: number; onOpen: () => void }) {
  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (event.currentTarget.classList.contains("is-active")) onOpen();
    }
  };

  return (
    <article
      className={`layer-panel ${layer.className}`}
      data-layer-index={index}
      tabIndex={0}
      aria-label={layer.title}
      onClick={(event) => {
        if (event.currentTarget.classList.contains("is-active") && !(event.target as HTMLElement).closest("a, button")) {
          onOpen();
        }
      }}
      onKeyDown={onKeyDown}
    >
      <span className="layer-index">{String(index + 1).padStart(2, "0")}</span>
      <div className="layer-content">
        <div>
          <span className="layer-kicker">{layer.kicker}</span>
          <h2>{layer.title}</h2>
          <p className="layer-copy">{layer.copy}</p>
          <div className="metric-strip">
            {layer.metrics.map(([label, value]) => (
              <div className="metric" key={`${label}-${value}`}>
                <strong>{label}</strong>
                <span>{value}</span>
              </div>
            ))}
          </div>
          <div className="action-row">
            <button className="primary-action" onClick={onOpen}>
              Open layer <ArrowRight size={17} />
            </button>
            <a className="secondary-action" href="#contact">
              Discuss this
            </a>
          </div>
        </div>
        <div className="holo-device" data-label={layer.device} />
      </div>
    </article>
  );
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    formRef.current?.reset();
  };

  return (
    <PageShell className="route-contact">
      <section className="page-intro">
        <div>
          <p className="eyebrow">Contact Axiora</p>
          <h1>Let's build the next layer of your business.</h1>
          <p className="lede">
            Start with a transformation conversation. Use this premium Axiora experience for product discovery, services, automation, hiring,
            payments, or a full business operating system.
          </p>
        </div>
        <aside className="intro-card">
          <strong>24/7</strong>
          <span>Digital presence with a calm, premium contact experience.</span>
        </aside>
      </section>

      <Reveal as="section" className="contact-section">
        <form className="contact-card" ref={formRef} onSubmit={submit}>
          <p className="eyebrow">Strategy call</p>
          <h2>Tell us what you want to modernize.</h2>
          <div className="form-grid">
            <label>
              Your name
              <input required placeholder="Name" />
            </label>
            <label>
              Email / Phone
              <input required placeholder="you@company.com / +91..." />
            </label>
            <label>
              Business requirement
              <textarea placeholder="Products, services, automation, hiring, payments, website redesign, or full business operating system..." />
            </label>
            <button className="primary-action" type="submit">
              Send enquiry <Send size={16} />
            </button>
            {sent ? <p className="form-status">Thanks. Your enquiry is ready for backend/CRM connection.</p> : null}
          </div>
        </form>
        <aside className="info-card">
          <p className="eyebrow">Contact information</p>
          <h2>Axiora Global Solutions</h2>
          <Stagger className="info-list">
            <StaggerItem><strong>Address</strong><span>3rd Floor, The Business Park - Pranava Group, Beside Harsha Toyota Showroom, Landmark Residency, Kothaguda, Hyderabad, Telangana - 500084, India.</span></StaggerItem>
            <StaggerItem><strong>Phone</strong><span>+91 7386095518</span></StaggerItem>
            <StaggerItem><strong>Website scope</strong><span>Home, Products, Services, and Contact Us with layered transparent sections.</span></StaggerItem>
            <StaggerItem><strong>Next production step</strong><span>Connect the form to email, CRM, or a database-backed API route.</span></StaggerItem>
          </Stagger>
        </aside>
      </Reveal>
    </PageShell>
  );
}

function LayerModal({ layer, onClose }: { layer: Layer; onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <m.div className="detail-modal open" aria-hidden="false" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button className="modal-backdrop" onClick={onClose} aria-label="Close details" />
      <m.article
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        initial={{ opacity: 0, y: 34, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={transition}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close details">
          <X size={20} />
        </button>
        <p className="eyebrow">{layer.kicker}</p>
        <h2 id="modal-title">{layer.title}</h2>
        <p>{layer.copy}</p>
        <div className="modal-grid">
          {layer.points.map((point) => (
            <div className="modal-point" key={point}>
              {point}
            </div>
          ))}
        </div>
        <a className="primary-action" href="#contact" onClick={onClose}>
          Request a strategy call <ArrowRight size={17} />
        </a>
      </m.article>
    </m.div>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <strong>Axiora Global Solutions</strong>
        <p>Layered Reality Interface rebuilt in Next.js with Tailwind CSS, Framer Motion, and smooth native scroll depth.</p>
      </div>
      <a href="#contact">Start a transformation conversation</a>
    </footer>
  );
}

function clamp(min: number, max: number, value: number) {
  return Math.min(max, Math.max(min, value));
}

// Short label for the slide rail, taken from the part after "/" in the kicker
// (e.g. "Product 03 / Payment OS" -> "Payment OS").
function slideName(layer: Layer) {
  const parts = layer.kicker.split("/");
  return (parts[1] ?? parts[0]).trim();
}
