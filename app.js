const pages = {
  home: {
    routeClass: 'route-home',
    kicker: 'Axiora Layered Reality Interface',
    title: 'Technology that feels like paradise.',
    copy: 'A premium homepage experience where business complexity dissolves into calm, clarity, automation, and measurable growth. Each layer is a real section, not a flattened image.',
    stat: ['4', 'Paradise layers', 'Home becomes an immersive executive journey.'],
    primary: ['Explore Products', '#products'],
    secondary: ['View Services', '#services'],
    layers: [
      {
        title: 'Paradise Gateway',
        kicker: 'Layer 01 · Arrival',
        className: 'paradise-1',
        copy: 'Axiora opens with an atmosphere of relief: a hyper-real gateway where enterprise technology feels calm, guided, and easy to trust.',
        device: 'A floating paradise command surface introduces Axiora as the technology partner that converts operational noise into business clarity.',
        metrics: [['2021', 'Established'], ['AI + SaaS', 'Core positioning'], ['Global', 'Delivery ambition']],
        points: ['Immersive brand arrival', 'Premium visual differentiation', 'Direct CTA to product discovery', 'Real HTML content for SEO']
      },
      {
        title: 'Business Clarity Lagoon',
        kicker: 'Layer 02 · Clarity',
        className: 'paradise-2',
        copy: 'The second layer turns chaos into visibility: workflows, hiring, payments, performance, and decisions are represented as clear executive signals.',
        device: 'A transparent operating map shows how Axiora can connect fragmented business processes into one intelligent ecosystem.',
        metrics: [['Workflow', 'Visibility'], ['Human', 'Approval points'], ['KPI', 'Governance']],
        points: ['Business-first storytelling', 'Founder/SME-friendly copy', 'Clear operational narrative', 'Soft glassmorphic depth']
      },
      {
        title: 'Automation Garden',
        kicker: 'Layer 03 · Intelligence',
        className: 'paradise-3',
        copy: 'AI is shown as silent infrastructure, not hype. The user sees automation working underneath while human approval remains in control.',
        device: 'Layered AI agents appear like luminous systems beneath the surface: trained for specific roles, guided by controls, targets, and review gates.',
        metrics: [['AI Assist', 'At key points'], ['RAG', 'Knowledge updates'], ['Approval', 'Major decisions']],
        points: ['AI without overpromising', 'Human-in-the-loop positioning', 'Automation confidence', 'Future-ready product narrative']
      },
      {
        title: 'Axiora Universe',
        kicker: 'Layer 04 · Conversion',
        className: 'paradise-4',
        copy: 'The final layer becomes a conversion gateway into Products, Services, and Contact. It keeps the paradise mood while turning attention into action.',
        device: 'A luminous route selector connects visitors to products, services, and contact pathways without breaking the cinematic experience.',
        metrics: [['Products', 'Platform suite'], ['Services', 'Execution engine'], ['Contact', 'Start now']],
        points: ['Clear conversion path', 'Memorable final scene', 'Smooth route transition', 'Premium CTA system']
      }
    ]
  },
  products: {
    routeClass: 'route-products',
    kicker: 'Product Universe',
    title: 'High-end extraterrestrial technology for modern business.',
    copy: 'Ten product layers create a cosmic product showroom. Each layer feels like advanced technology, but the content stays business-focused and easy to understand.',
    stat: ['10', 'Product layers', 'A cinematic suite for AI, SaaS, hiring, payments, creativity, and business intelligence.'],
    primary: ['Talk to Axiora', '#contact'],
    secondary: ['View Services', '#services'],
    layers: [
      {
        title: 'Sales & Employee Performance CRM', kicker: 'Product 01 · Revenue Control', className: 'product-1',
        copy: 'A unified CRM for marketing automation, sales execution, employee performance tracking, and management visibility.',
        device: 'Pipeline intelligence, team scorecards, task controls, revenue signals, and performance heatmaps in one orbital dashboard.',
        metrics: [['Sales', 'Execution'], ['Teams', 'Performance'], ['Leads', 'Automation']],
        points: ['Unified sales visibility', 'Employee performance tracking', 'Marketing-to-sales workflow', 'Management control layer']
      },
      {
        title: 'AI Interviewer', kicker: 'Product 02 · Hiring Intelligence', className: 'product-2',
        copy: 'An autonomous hiring intelligence platform that screens, interviews, evaluates, and recommends candidates with structured analytics.',
        device: 'Candidate orbit map with interview signals, skill confidence, behavioral insights, and recommendation score.',
        metrics: [['Screening', 'Automated'], ['Bias', 'Reduced'], ['Hiring', 'Faster']],
        points: ['Structured candidate evaluation', 'Automated interview flow', 'Hiring analytics', 'Reduced manual workload']
      },
      {
        title: 'PayWithEase', kicker: 'Product 03 · Payment OS', className: 'product-3',
        copy: 'An AI-enabled business payment operating system for SMEs to manage collections, commitments, installments, expenses, and profit visibility.',
        device: 'Payment constellations show receivables, dues, cashflow risk, commitments, and profit direction in one control surface.',
        metrics: [['Cashflow', 'Visibility'], ['SME', 'Focused'], ['Profit', 'Signals']],
        points: ['Collections tracking', 'Expense intelligence', 'Installment visibility', 'Profit-aware dashboard']
      },
      {
        title: 'Udyogaa AI', kicker: 'Product 04 · Hiring Ecosystem', className: 'product-4',
        copy: 'A hiring automation ecosystem designed to remove vendors, fake profiles, and backout uncertainty through AI trust and transparency.',
        device: 'Trust rings validate candidates, employers, skills, and hiring commitments across a transparent talent network.',
        metrics: [['Trust', 'Validation'], ['Hiring', 'Transparent'], ['Backouts', 'Reduced']],
        points: ['Vendor-free hiring vision', 'Candidate authenticity signals', 'Backout risk reduction', 'AI matching foundation']
      },
      {
        title: 'Upadi AI', kicker: 'Product 05 · Income Ecosystem', className: 'product-5',
        copy: 'A zero-unemployment ecosystem vision enabling people to earn through micro-jobs, selling, matching, and AI-supported trust systems.',
        device: 'An income galaxy connects daily opportunities, micro-tasks, sellers, local demand, and trust-matched work.',
        metrics: [['Micro-jobs', 'Daily earning'], ['Matching', 'AI aided'], ['Trust', 'Ecosystem']],
        points: ['Opportunity discovery', 'Micro-job matching', 'Seller enablement', 'Economic inclusion concept']
      },
      {
        title: 'AI Personal Assistant', kicker: 'Product 06 · Human Support', className: 'product-6',
        copy: 'A human-like AI companion concept designed to support, guide, and provide calm assistance in everyday life.',
        device: 'A soft intelligence orb organizes reminders, emotional clarity prompts, personal guidance, and task support.',
        metrics: [['Assist', 'Everyday'], ['Calm', 'Guidance'], ['Human', 'Tone']],
        points: ['Daily support system', 'Human-like guidance', 'Task organization', 'Emotion-aware experience design']
      },
      {
        title: 'Hologram AI', kicker: 'Product 07 · Spatial Communication', className: 'product-7',
        copy: 'Life-sized holographic interaction concept for communication, learning, collaboration, and immersive presentation experiences.',
        device: 'A spatial stage projects avatars, real-time gestures, collaborative objects, and live interaction surfaces.',
        metrics: [['3D', 'Presence'], ['Gesture', 'Tracking'], ['Learning', 'Immersive']],
        points: ['Spatial collaboration', 'Life-sized presentation layer', 'Real-time interaction concept', 'Education and demo use cases']
      },
      {
        title: 'Imagine AI', kicker: 'Product 08 · Generative Studio', className: 'product-8',
        copy: 'A generative AI platform concept that transforms ideas into images, videos, audio, scripts, and creative business assets.',
        device: 'A creation engine converts prompts into visual, audio, script, and campaign modules in a secure creative workspace.',
        metrics: [['Images', 'Generated'], ['Video', 'Creation'], ['Scripts', 'Instant']],
        points: ['Creative asset generation', 'Prompt-to-content flow', 'Business campaign support', 'Secure creation workspace']
      },
      {
        title: 'Axiora Pulse', kicker: 'Product 09 · Idea Validation', className: 'product-9',
        copy: 'An AI-driven platform for entrepreneurs to validate business ideas using market signals, scoring, and investor-ready insight structures.',
        device: 'Market pulse radar maps idea strength, target audience, risks, pricing logic, and investor-readiness.',
        metrics: [['Ideas', 'Validated'], ['Market', 'Signals'], ['Investor', 'Ready']],
        points: ['Business idea validation', 'Market-data orientation', 'Risk and scorecards', 'Founder decision support']
      },
      {
        title: 'Axiora Business OS', kicker: 'Product 10 · Future Platform', className: 'product-10',
        copy: 'A proposed 10th flagship layer: one business operating system connecting CRM, payments, hiring, tasks, performance, approvals, and executive control.',
        device: 'The mothership layer unifies every Axiora product into one operating cockpit for solo proprietors, MSMEs, and growth-stage businesses.',
        metrics: [['Business', 'Operating system'], ['Controls', 'User-defined'], ['Automation', 'Governed']],
        points: ['Unified platform vision', 'Cross-product integration', 'Human approval gates', 'Monthly/quarterly target control']
      }
    ]
  },
  services: {
    routeClass: 'route-services',
    kicker: 'Service Landscape',
    title: 'Every service becomes a beautiful part of the growth scenery.',
    copy: 'Ten scenic layers convert technical services into a calm transformation journey: consulting, engineering, cloud, data, QA, teams, and managed support.',
    stat: ['10', 'Service layers', 'A scenic service catalog built around business modernization and scalable delivery.'],
    primary: ['Start with Services', '#contact'],
    secondary: ['Explore Products', '#products'],
    layers: [
      { title: 'IT Services & Consulting', kicker: 'Service 01 · Observatory', className: 'service-1', copy: 'Strategic consulting aligned with business goals, target architecture, and practical technology roadmaps.', device: 'A mountain observatory scans current systems, future architecture, risks, and business-aligned modernization paths.', metrics: [['Consult', 'Assess'], ['Roadmap', 'Plan'], ['Value', 'Align']], points: ['Business-goal alignment', 'Technology assessment', 'Architecture roadmap', 'Modernization planning'] },
      { title: 'Software & Product Development', kicker: 'Service 02 · City Bridge', className: 'service-2', copy: 'Custom web, mobile, SaaS, and enterprise applications engineered for scalability, security, performance, and user experience.', device: 'A futuristic bridge connects ideas to production using UX, engineering, cloud-ready architecture, and launch discipline.', metrics: [['Web', 'Apps'], ['Mobile', 'Apps'], ['SaaS', 'Platforms']], points: ['Custom application development', 'Scalable architecture', 'UX-focused build', 'Enterprise-grade engineering'] },
      { title: 'AI & Automation Solutions', kicker: 'Service 03 · Intelligence Forest', className: 'service-3', copy: 'Workflow automation and AI-powered systems that improve operational speed, decision quality, and execution accuracy.', device: 'A luminous forest represents trained automation paths, decision assists, workflow triggers, and approval checkpoints.', metrics: [['AI', 'Assist'], ['Workflow', 'Automate'], ['Speed', 'Improve']], points: ['Workflow automation', 'AI decision support', 'Operational efficiency', 'Human control gates'] },
      { title: 'Digital Transformation', kicker: 'Service 04 · Sunrise', className: 'service-4', copy: 'End-to-end modernization of legacy systems, business processes, cloud models, and digital operating methods.', device: 'A sunrise skyline transforms legacy roads into cloud-first workflows, connected systems, and modern process design.', metrics: [['Legacy', 'Modernize'], ['Cloud', 'Adopt'], ['Process', 'Redesign']], points: ['Legacy modernization', 'Cloud-first adoption', 'Workflow redesign', 'Business transformation roadmap'] },
      { title: 'SaaS & Platform Engineering', kicker: 'Service 05 · Floating Architecture', className: 'service-5', copy: 'Scalable, multi-tenant SaaS platforms built for reliability, extensibility, global deployment, and continuous innovation.', device: 'Floating cloud platforms show tenants, modules, APIs, monitoring, roles, billing, and product scalability.', metrics: [['Multi-tenant', 'Ready'], ['Global', 'Deploy'], ['Reliable', 'Scale']], points: ['SaaS architecture', 'Multi-tenant systems', 'Platform extensibility', 'Product scalability'] },
      { title: 'Cloud & DevOps Services', kicker: 'Service 06 · Sky Highway', className: 'service-6', copy: 'Cloud-native infrastructure, migration, automation pipelines, CI/CD, resilience, and secure deployment operations.', device: 'Sky highways route builds, releases, cloud workloads, observability, security, and infrastructure automation.', metrics: [['CI/CD', 'Automate'], ['Cloud', 'Optimize'], ['Resilience', 'Enhance']], points: ['Cloud migration', 'CI/CD pipelines', 'Infrastructure automation', 'Secure cloud operations'] },
      { title: 'Data Engineering & Analytics', kicker: 'Service 07 · Crystal River', className: 'service-7', copy: 'Modern data infrastructure that converts raw data into dashboards, analytics, and actionable decision intelligence.', device: 'A crystal river turns raw streams into structured pipelines, business intelligence, dashboards, and executive signals.', metrics: [['Data', 'Pipelines'], ['BI', 'Dashboards'], ['Insights', 'Actionable']], points: ['Data pipelines', 'Analytics platforms', 'Dashboard engineering', 'Decision intelligence'] },
      { title: 'QA & Test Automation', kicker: 'Service 08 · Precision Garden', className: 'service-8', copy: 'Comprehensive quality assurance for reliability, performance, scalability, and confidence across applications and platforms.', device: 'A precision garden tests every path, load, edge case, regression, release condition, and user-critical workflow.', metrics: [['QA', 'Coverage'], ['Tests', 'Automated'], ['Release', 'Confidence']], points: ['Manual and automated QA', 'Regression testing', 'Performance validation', 'Release quality control'] },
      { title: 'IT Staffing & Dedicated Teams', kicker: 'Service 09 · Talent Valley', className: 'service-9', copy: 'Flexible engineering talent and dedicated teams that extend capabilities and accelerate delivery.', device: 'A connected valley maps roles, skills, delivery pods, governance, communication, and extension of client teams.', metrics: [['Teams', 'Dedicated'], ['Talent', 'Flexible'], ['Delivery', 'Faster']], points: ['Dedicated developers', 'Flexible staffing', 'Team extension', 'Delivery acceleration'] },
      { title: 'Managed IT & Support Services', kicker: 'Service 10 · Night Control Center', className: 'service-10', copy: 'Proactive monitoring and continuous support to maintain system stability, security, uptime, and performance.', device: 'A calm control center watches systems, incidents, uptime signals, security health, and support workflows.', metrics: [['Monitor', 'Proactive'], ['Support', 'Continuous'], ['Stability', 'Maintain']], points: ['System monitoring', 'Incident response', 'Security and stability', 'Continuous support'] }
    ]
  }
};

const app = document.querySelector('#app');
const modal = document.querySelector('[data-modal]');
const modalTitle = document.querySelector('[data-modal-title]');
const modalKicker = document.querySelector('[data-modal-kicker]');
const modalCopy = document.querySelector('[data-modal-copy]');
const modalPoints = document.querySelector('[data-modal-points]');
const header = document.querySelector('[data-header]');
const mobileMenu = document.querySelector('[data-mobile-menu]');
const mobilePanel = document.querySelector('[data-mobile-panel]');
let activeRoute = null;

function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
function routeFromHash() {
  const route = (location.hash || '#home').replace('#', '').toLowerCase();
  return pages[route] ? route : 'home';
}

function renderRoute() {
  const route = routeFromHash();
  activeRoute = route;
  const page = pages[route];
  document.title = `Axiora · ${route[0].toUpperCase() + route.slice(1)} Layered Reality`;
  document.body.className = page.routeClass;
  app.innerHTML = route === 'contact' ? renderContact() : renderLayeredPage(route, page);
  document.querySelectorAll('.main-nav a, .mobile-panel a').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${route}`);
  });
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  setTimeout(updateStacks, 50);
}

function renderLayeredPage(route, page) {
  return `
    <section class="page-shell ${page.routeClass}">
      <div class="page-intro">
        <div>
          <p class="eyebrow">${page.kicker}</p>
          <h1>${page.title}</h1>
          <p class="lede">${page.copy}</p>
          <div class="action-row">
            <a class="primary-action" href="${page.primary[1]}">${page.primary[0]}</a>
            <a class="secondary-action" href="${page.secondary[1]}">${page.secondary[0]}</a>
          </div>
        </div>
        <aside class="intro-card">
          <strong>${page.stat[0]}</strong>
          <span>${page.stat[1]}<br>${page.stat[2]}</span>
        </aside>
      </div>
      <section class="stack-shell" style="--count:${page.layers.length}" data-stack data-route="${route}">
        <div class="sticky-frame">
          ${page.layers.map((layer, index) => renderLayer(layer, index, page.layers.length)).join('')}
          <div class="stack-ui" aria-label="Layer controls">
            ${page.layers.map((_, index) => `<button class="stack-dot" data-goto-layer="${index}" aria-label="Go to layer ${index + 1}"></button>`).join('')}
          </div>
        </div>
      </section>
    </section>`;
}

function renderLayer(layer, index, count) {
  const number = String(index + 1).padStart(2, '0');
  return `
    <article class="layer-panel ${layer.className}" data-layer-index="${index}" tabindex="0" aria-label="${layer.title}">
      <span class="layer-index">${number}</span>
      <div class="layer-content">
        <div>
          <span class="layer-kicker">${layer.kicker}</span>
          <h2>${layer.title}</h2>
          <p class="layer-copy">${layer.copy}</p>
          <div class="metric-strip">
            ${layer.metrics.map(metric => `<div class="metric"><strong>${metric[0]}</strong><span>${metric[1]}</span></div>`).join('')}
          </div>
          <div class="action-row">
            <button class="primary-action" data-open-details="${index}">Open layer</button>
            <a class="secondary-action" href="#contact">Discuss this</a>
          </div>
        </div>
        <div class="holo-device" data-label="${layer.device.replace(/"/g, '&quot;')}"></div>
      </div>
    </article>`;
}

function renderContact() {
  return `
    <section class="page-shell route-contact">
      <div class="page-intro">
        <div>
          <p class="eyebrow">Contact Axiora</p>
          <h1>Let’s build the next layer of your business.</h1>
          <p class="lede">Start with a transformation conversation. Use this prototype as the visual direction for a premium Axiora experience, then connect the form to your CRM, email, or backend.</p>
        </div>
        <aside class="intro-card">
          <strong>24×7</strong>
          <span>Digital presence with a calm, premium contact experience.</span>
        </aside>
      </div>
      <section class="contact-section">
        <form class="contact-card" onsubmit="event.preventDefault(); alert('Prototype form: connect this to your backend, CRM, or email service.');">
          <p class="eyebrow">Strategy call</p>
          <h2 style="font-family:var(--font-display);font-size:clamp(38px,5vw,70px);line-height:.94;letter-spacing:-.055em;margin-bottom:20px;">Tell us what you want to modernize.</h2>
          <div class="form-grid">
            <label>Your name<input required placeholder="Name" /></label>
            <label>Email / Phone<input required placeholder="you@company.com / +91..." /></label>
            <label>Business requirement<textarea placeholder="Products, services, automation, hiring, payments, website redesign, or full business operating system..."></textarea></label>
            <button class="primary-action" type="submit">Send enquiry</button>
          </div>
        </form>
        <aside class="info-card">
          <p class="eyebrow">Contact information</p>
          <h2 style="font-family:var(--font-display);font-size:48px;line-height:.96;letter-spacing:-.045em;">Axiora Global Solutions</h2>
          <div class="info-list">
            <div><strong>Address</strong><span>3rd Floor, The Business Park – Pranava Group, Beside Harsha Toyota Showroom, Landmark Residency, Kothaguda, Hyderabad, Telangana – 500084, India.</span></div>
            <div><strong>Phone</strong><span>+91 7386095518</span></div>
            <div><strong>Website scope</strong><span>Home, Products, Services, and Contact Us with layered transparent sections.</span></div>
            <div><strong>Next production step</strong><span>Convert this static prototype into Next.js, connect forms, optimize images, and deploy.</span></div>
          </div>
        </aside>
      </section>
    </section>`;
}

function updateStacks() {
  document.querySelectorAll('[data-stack]').forEach(stack => {
    const panels = [...stack.querySelectorAll('.layer-panel')];
    const dots = [...stack.querySelectorAll('.stack-dot')];
    const max = panels.length - 1;
    const rect = stack.getBoundingClientRect();
    const scrollable = Math.max(1, stack.offsetHeight - window.innerHeight);
    const progress = clamp(-rect.top / scrollable, 0, 1);
    const virtual = progress * max;
    const active = Math.round(virtual);
    stack.dataset.active = active;

    panels.forEach((panel, index) => {
      const delta = index - virtual;
      const abs = Math.abs(delta);
      const y = delta * 62;
      const x = delta * 14;
      const scale = clamp(1 - abs * 0.043, 0.68, 1);
      const rotate = clamp(delta * -1.8, -8, 8);
      const opacity = clamp(0.94 - abs * 0.085, 0.32, 0.96);
      const z = 1000 - Math.round(abs * 70) + (index >= active ? 8 : 0);
      panel.style.transform = `translate3d(${x}px, ${y}px, ${-abs * 70}px) scale(${scale}) rotateX(${rotate}deg)`;
      panel.style.opacity = opacity;
      panel.style.zIndex = z;
      panel.classList.toggle('is-active', index === active);
      panel.style.pointerEvents = Math.abs(index - active) <= 0 ? 'auto' : 'none';
    });

    dots.forEach((dot, index) => dot.classList.toggle('active', index === active));
  });
}

function gotoLayer(stack, index) {
  const max = stack.querySelectorAll('.layer-panel').length - 1;
  const progress = max === 0 ? 0 : index / max;
  const target = stack.offsetTop + progress * (stack.offsetHeight - window.innerHeight);
  window.scrollTo({ top: target, behavior: 'smooth' });
}

function openModal(route, index) {
  const layer = pages[route]?.layers?.[index];
  if (!layer) return;
  modalTitle.textContent = layer.title;
  modalKicker.textContent = layer.kicker;
  modalCopy.textContent = layer.copy;
  modalPoints.innerHTML = layer.points.map(point => `<div class="modal-point">${point}</div>`).join('');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

document.addEventListener('click', event => {
  const menuButton = event.target.closest('[data-mobile-menu]');
  if (menuButton) {
    mobilePanel.classList.toggle('open');
    mobilePanel.setAttribute('aria-hidden', mobilePanel.classList.contains('open') ? 'false' : 'true');
    return;
  }
  const mobileLink = event.target.closest('.mobile-panel a');
  if (mobileLink) mobilePanel.classList.remove('open');

  const dot = event.target.closest('[data-goto-layer]');
  if (dot) {
    const stack = dot.closest('[data-stack]');
    gotoLayer(stack, Number(dot.dataset.gotoLayer));
    return;
  }
  const detailButton = event.target.closest('[data-open-details]');
  if (detailButton) {
    const stack = detailButton.closest('[data-stack]');
    openModal(stack.dataset.route, Number(detailButton.dataset.openDetails));
    return;
  }
  const panel = event.target.closest('.layer-panel');
  if (panel && panel.classList.contains('is-active') && !event.target.closest('a')) {
    const stack = panel.closest('[data-stack]');
    openModal(stack.dataset.route, Number(panel.dataset.layerIndex));
    return;
  }
  if (event.target.closest('[data-close-modal]')) closeModal();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeModal();
  if ((event.key === 'Enter' || event.key === ' ') && event.target.classList?.contains('layer-panel')) {
    const panel = event.target;
    const stack = panel.closest('[data-stack]');
    if (panel.classList.contains('is-active')) openModal(stack.dataset.route, Number(panel.dataset.layerIndex));
  }
});

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
  updateStacks();
}, { passive: true });
window.addEventListener('resize', updateStacks);
window.addEventListener('hashchange', renderRoute);
renderRoute();
