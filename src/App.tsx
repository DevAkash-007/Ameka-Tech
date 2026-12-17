import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Blocks,
  Check,
  ChevronDown,
  Code2,
  Compass,
  Globe2,
  Mail,
  Menu,
  MonitorSmartphone,
  PenTool,
  Send,
  ShieldCheck,
  Sparkles,
  Terminal,
  WandSparkles,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const navigation = [
  ["Services", "#services"],
  ["Approach", "#approach"],
  ["Work", "#work"],
  ["About", "#about"],
] as const;

const services = [
  {
    number: "01",
    title: "Website development",
    description:
      "Distinctive, fast, and easy-to-use websites that turn first impressions into lasting connections.",
    icon: MonitorSmartphone,
    tags: ["Business websites", "E-commerce", "Portfolio sites", "Custom builds", "Landing pages", "Redesign & care"],
    color: "mint",
  },
  {
    number: "02",
    title: "Software & applications",
    description:
      "Thoughtful digital tools that simplify the way your team works and help your business scale.",
    icon: Terminal,
    tags: ["Custom software", "Web applications", "Management systems", "Billing & inventory", "CRM & ERP", "Automation"],
    color: "violet",
  },
  {
    number: "03",
    title: "Domains & hosting",
    description:
      "The dependable foundations behind your online presence, set up and supported from day one.",
    icon: Globe2,
    tags: ["Registration", "Transfer & renewal", "Web hosting", "Business email", "SSL certificates", "Deployment"],
    color: "blue",
  },
  {
    number: "04",
    title: "UI/UX & brand design",
    description:
      "A clear, cohesive visual identity and digital experience your customers remember.",
    icon: PenTool,
    tags: ["Product design", "Brand identity", "Creative graphics", "Social content"],
    color: "pink",
  },
  {
    number: "05",
    title: "Digital growth & support",
    description:
      "Practical ongoing support that keeps your digital presence healthy, discoverable, and moving forward.",
    icon: Workflow,
    tags: ["Search optimization", "Maintenance", "Technical support", "Digital strategy"],
    color: "amber",
  },
];

const reasons = [
  {
    icon: WandSparkles,
    title: "Made for your next chapter",
    text: "No one-size-fits-all answers. We shape the right scope around your goals and make your investment count.",
  },
  {
    icon: Code2,
    title: "Built with intention",
    text: "Modern, dependable technology—chosen for what it can do for your business, not just for show.",
  },
  {
    icon: ShieldCheck,
    title: "Quality in the details",
    text: "Careful design, considered development, and thorough testing come together in every delivery.",
  },
  {
    icon: Compass,
    title: "A partner, not a handoff",
    text: "Clear communication, reliable support, and realistic milestones that keep delivery moving on time.",
  },
];

const projects = [
  {
    name: "Northline Studio",
    type: "Brand & web concept",
    category: "Websites",
    layout: "northline",
    tag: "Concept preview",
  },
  {
    name: "Form & Field",
    type: "Commerce experience",
    category: "E-commerce",
    layout: "field",
    tag: "Concept preview",
  },
  {
    name: "Orbit Desk",
    type: "Operations dashboard",
    category: "Software",
    layout: "orbit",
    tag: "Concept preview",
  },
  {
    name: "Studio Serein",
    type: "Visual identity system",
    category: "Design",
    layout: "serein",
    tag: "Concept preview",
  },
];

const steps = [
  ["01", "Listen & understand", "We start with your goals, your audience, and what success means to you."],
  ["02", "Plan the right path", "Together, we shape the scope, milestones, and technology for the work ahead."],
  ["03", "Design with purpose", "We explore the experience and visual direction before moving into production."],
  ["04", "Build & refine", "Your solution comes to life through focused development and thoughtful collaboration."],
  ["05", "Test every detail", "We review functionality, responsiveness, and quality before anything goes live."],
  ["06", "Launch & support", "We make the transition smoothly and stay available as your needs evolve."],
];

const filters = ["All", "Websites", "E-commerce", "Software", "Design"] as const;
type ProjectFilter = (typeof filters)[number];

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="AmeKa Tech, home">
      <img className="brand-logo" src="/ameka-tech-logo.jpg" alt="AmeKa Tech — Build, Sell, Grow" />
    </a>
  );
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: reduceMotion ? 0 : 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ProjectPreview({ layout }: { layout: string }) {
  return (
    <div className={`project-preview preview-${layout}`} aria-hidden="true">
      <div className="preview-window">
        <div className="preview-browser">
          <span />
          <span />
          <span />
          <i />
        </div>
        {layout === "northline" && (
          <div className="preview-northline">
            <div className="preview-wordmark">NORTHLINE<span>®</span></div>
            <div className="preview-northline-copy">A quieter kind<br />of confidence.</div>
            <div className="preview-photo preview-arch"><span /></div>
            <div className="preview-small-line" />
          </div>
        )}
        {layout === "field" && (
          <div className="preview-field">
            <div className="preview-field-nav">FORM & FIELD <span>SHOP&nbsp;&nbsp; ABOUT</span></div>
            <div className="preview-field-heading">Objects for<br />everyday rituals.</div>
            <div className="preview-field-products">
              <span className="field-vase" />
              <span className="field-chair" />
              <span className="field-lamp" />
            </div>
            <div className="preview-field-caption">Thoughtfully made, made to last.</div>
          </div>
        )}
        {layout === "orbit" && (
          <div className="preview-orbit">
            <div className="preview-side"><b>◎ ORBIT</b><span>Overview</span><span>Projects</span><span>Team</span></div>
            <div className="preview-dash">
              <div className="preview-dash-top">Good morning <b>↗</b></div>
              <div className="preview-stat-row"><span /><span /><span /></div>
              <div className="preview-chart"><i /><i /><i /><i /><i /><i /><i /></div>
              <div className="preview-bars"><i /><i /><i /><i /></div>
            </div>
          </div>
        )}
        {layout === "serein" && (
          <div className="preview-serein">
            <div className="preview-serein-title">SEREIN</div>
            <div className="preview-serein-orb" />
            <div className="preview-serein-caption">A study in soft light<br />IDENTITY / 2025</div>
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const [formStatus, setFormStatus] = useState("");
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(true);
  const reduceMotion = useReducedMotion();
  const visibleProjects =
    activeFilter === "All" ? projects : projects.filter((project) => project.category === activeFilter);

  useEffect(() => {
    if (reduceMotion) {
      setLoading(false);
      return;
    }
    const timer = window.setTimeout(() => setLoading(false), 500);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setFormStatus("");
    setFormError("");
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const service = String(data.get("service") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !service || !message) {
      setFormError("Please complete each required field before sending.");
      return;
    }

    const subject = encodeURIComponent(`Website inquiry — ${service}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nService: ${service}\n\n${message}`,
    );
    window.location.href = `mailto:hello@yourcompany.com?subject=${subject}&body=${body}`;
    setFormStatus("Your message is ready in your email app. Review it and press send to get in touch.");
    form.reset();
  }

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            className="page-loader"
            role="status"
            aria-label="Loading AmeKa Tech"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
          >
            <Brand />
            <span className="loader-track"><i /></span>
            <span className="loader-caption">THOUGHTFUL TECHNOLOGY, MADE FOR WHAT’S NEXT</span>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="announcement">
        <span className="announcement-dot" />
        <span>Thoughtful technology. Made for what’s next.</span>
        <a href="#services">Discover what we do <ArrowRight size={13} /></a>
      </div>

      <header className="site-header" id="top">
        <nav className="nav-shell" aria-label="Main navigation">
          <Brand />
          <div className="desktop-nav">
            {navigation.map(([label, href]) => (
              <a key={label} href={href}>{label}</a>
            ))}
            <a className="nav-contact" href="#contact">
              Let’s talk <ArrowUpRight size={15} />
            </a>
          </div>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-navigation"
              className="mobile-nav"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
            >
              {navigation.map(([label, href]) => (
                <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={16} /></a>
              ))}
              <a href="#contact" onClick={() => setMenuOpen(false)}>Let’s talk<ArrowUpRight size={16} /></a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section className="hero section-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <Reveal>
              <div className="eyebrow"><span className="eyebrow-line" /> DIGITAL, BUILT FORWARD</div>
              <h1 id="hero-title">A better digital<br />world starts <span>here.</span></h1>
              <p className="hero-lede">
                We bring thoughtful design and technology together to move your business forward.
                From standout websites to custom software, your next chapter starts here.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#services">Explore our services <ArrowRight size={17} /></a>
                <a className="button button-quiet" href="#contact">Let’s work together <ArrowUpRight size={16} /></a>
              </div>
              <div className="hero-note">
                <div className="note-avatars" aria-hidden="true"><i>A</i><i>+</i><i>◎</i></div>
                <span>Good ideas, made real.<br /><b>One thoughtful step at a time.</b></span>
              </div>
            </Reveal>
          </div>
          <div className="hero-art" aria-label="Abstract illustration of connected digital systems">
            <div className="hero-art-glow" />
            <div className="hero-grid" />
            <motion.div
              className="orbit orbit-one"
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 42, ease: "linear", repeat: Infinity }}
            />
            <motion.div
              className="orbit orbit-two"
              animate={reduceMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 58, ease: "linear", repeat: Infinity }}
            />
            <motion.div
              className="hero-core"
              animate={reduceMotion ? undefined : { y: [0, -9, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="core-glass"><div className="core-symbol"><span /><span /><span /></div></div>
            </motion.div>
            <div className="orbit-node node-top"><Sparkles size={16} /><span>Design</span></div>
            <div className="orbit-node node-right"><Blocks size={16} /><span>Build</span></div>
            <div className="orbit-node node-bottom"><Zap size={16} /><span>Grow</span></div>
            <div className="art-label label-one"><span className="live-dot" /> IDEAS INTO IMPACT</div>
            <div className="art-label label-two">DIGITAL / 01—∞</div>
            <motion.div
              className="floating-tile tile-code"
              animate={reduceMotion ? undefined : { y: [0, -7, 0], rotate: [0, 1, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            ><Code2 size={17} /><span>Built for you</span></motion.div>
            <motion.div
              className="floating-tile tile-spark"
              animate={reduceMotion ? undefined : { y: [0, 7, 0], rotate: [0, -2, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
            ><Asterisk size={20} /><span>Made to matter</span></motion.div>
          </div>
          <a className="scroll-cue" href="#services"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
          <div className="hero-bottom-line"><span>INDEPENDENT THINKING</span><i /><span>CONNECTED SOLUTIONS</span><i /><span>BUILT TO MOVE YOU FORWARD</span></div>
        </section>

        <section className="intro-strip" aria-label="AmeKa Tech introduction">
          <div className="section-wrap intro-strip-inner">
            <p>One partner for your <span>digital everything.</span></p>
            <span className="intro-strip-sub">Ideas, meet execution <ArrowDownRight size={18} /></span>
          </div>
        </section>

        <section className="services-section section-wrap section-pad" id="services">
          <Reveal className="section-heading-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> WHAT WE DO</div>
              <h2>All the right pieces.<br /><span>One connected picture.</span></h2>
            </div>
            <p className="section-aside">The right solution isn’t always one thing. Bring us a goal, a challenge, or just a starting point—we’ll figure out the best way forward together.</p>
          </Reveal>
          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.number} delay={index * 0.06}>
                  <motion.article className={`service-card tone-${service.color}`} whileHover={reduceMotion ? undefined : { y: -6 }} transition={{ duration: 0.25 }}>
                    <div className="service-topline"><span>{service.number} / 05</span><ArrowUpRight size={16} /></div>
                    <div className="service-icon"><Icon size={20} strokeWidth={1.7} /></div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <div className="service-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <a className="text-link" href="#contact" aria-label={`Learn more about ${service.title}`}>
                      Explore service <ArrowRight size={15} />
                    </a>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-wrap section-pad about-layout">
            <Reveal className="about-copy">
              <div className="eyebrow"><span className="eyebrow-line" /> WHY AMEKA TECH</div>
              <h2>Big-picture thinking.<br /><span>Personal attention.</span></h2>
              <p>Technology should make the complex feel simple. We pair creative thinking with dependable execution, so every detail works harder for your business.</p>
              <a className="button button-outline" href="#contact">Get to know us <ArrowUpRight size={16} /></a>
              <div className="about-signoff"><span className="signature-star"><Sparkles size={18} /></span><span>Good work comes from<br /><b>good working relationships.</b></span></div>
            </Reveal>
            <div className="reason-grid">
              {reasons.map((reason, index) => {
                const Icon = reason.icon;
                return (
                  <Reveal key={reason.title} delay={index * 0.08}>
                    <article className="reason-card">
                      <div className="reason-icon"><Icon size={18} /></div>
                      <h3>{reason.title}</h3>
                      <p>{reason.text}</p>
                      <span className="reason-index">0{index + 1}</span>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
          <div className="about-marquee" aria-hidden="true"><span>MAKE IT MEANINGFUL</span><i>✳</i><span>MAKE IT MEANINGFUL</span><i>✳</i><span>MAKE IT MEANINGFUL</span></div>
        </section>

        <section className="work-section section-wrap section-pad" id="work">
          <Reveal className="section-heading-row work-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> SELECTED DIRECTIONS</div>
              <h2>Possibilities, <span>made visible.</span></h2>
            </div>
            <p className="section-aside">A glimpse of the kinds of digital experiences we can create. These are illustrative concepts—not client work.</p>
          </Reveal>
          <div className="filter-row" role="group" aria-label="Filter project concepts">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={activeFilter === filter ? "filter-chip is-active" : "filter-chip"}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >{filter}</button>
            ))}
          </div>
          <motion.div className="projects-grid" layout>
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => (
                <motion.article
                  className="project-card"
                  key={project.name}
                  layout
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: reduceMotion ? 0 : 0.32, delay: index * 0.04 }}
                >
                  <ProjectPreview layout={project.layout} />
                  <div className="project-details">
                    <div><h3>{project.name}</h3><span>{project.type}</span></div>
                    <span className="project-tag">{project.tag}</span>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
          <p className="concept-note"><Sparkles size={14} /> Concept previews are placeholders and are not represented as completed client projects.</p>
        </section>

        <section className="process-section" id="approach">
          <div className="section-wrap section-pad">
            <Reveal className="process-heading">
              <div className="eyebrow"><span className="eyebrow-line" /> HOW WE WORK</div>
              <h2>A good process makes<br /><span>great work possible.</span></h2>
              <p>Clear steps, shared momentum, and no surprises. Here’s how we take a good idea from first conversation to launch day.</p>
            </Reveal>
            <div className="process-list">
              {steps.map(([number, title, text], index) => (
                <Reveal key={number} delay={index * 0.04}>
                  <div className="process-step">
                    <span className="process-number">{number}</span>
                    <div className="process-marker"><span /></div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    {index < steps.length - 1 && <div className="process-connector" aria-hidden="true" />}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="testimonial-section section-wrap section-pad">
          <Reveal className="testimonial-card">
            <div className="testimonial-top">
              <div className="eyebrow"><span className="eyebrow-line" /> THE GOOD WORD</div>
              <span className="testimonial-mark">“</span>
            </div>
            <div className="testimonial-content">
              <div className="quote-decoration"><Sparkles size={20} /></div>
              <h2>Good work speaks for itself.<br /><span>Real stories, coming soon.</span></h2>
              <p>We’re making room here for honest words from the people we work with. Check back when we have customer feedback to share—with their permission, of course.</p>
              <span className="testimonial-attribution">A PLACE FOR VERIFIED CLIENT STORIES</span>
            </div>
            <div className="testimonial-side-label">NO MADE-UP REVIEWS. EVER.</div>
          </Reveal>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap section-pad contact-layout">
            <Reveal className="contact-copy">
              <div className="eyebrow"><span className="eyebrow-line" /> YOUR NEXT MOVE</div>
              <h2>Let’s make<br />something <span>matter.</span></h2>
              <p>Have a project in mind, or a challenge you’d like to untangle? Tell us a little about it. We’ll take it from there.</p>
              <div className="contact-methods">
                <a href="mailto:hello@yourcompany.com" className="contact-method">
                  <span className="contact-method-icon"><Mail size={18} /></span>
                  <span><small>EMAIL US</small><b>hello@yourcompany.com</b><em>Replace this placeholder before launch</em></span>
                  <ArrowUpRight size={17} />
                </a>
                <a href="https://wa.me/?text=Hi%20AmeKa%20Tech%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noreferrer" className="contact-method">
                  <span className="contact-method-icon contact-whatsapp">↗</span>
                  <span><small>WHATSAPP</small><b>Start a conversation</b><em>Choose a contact in WhatsApp</em></span>
                  <ArrowUpRight size={17} />
                </a>
              </div>
              <div className="contact-placeholder-note">Business address, phone, and social links can be added when you share the details.</div>
            </Reveal>
            <Reveal className="contact-form-wrap" delay={0.1}>
              <form className="contact-form" onSubmit={handleContactSubmit} noValidate>
                <div className="form-heading"><span>Tell us about it</span><span><i /> WE’RE ALL EARS</span></div>
                <div className="form-grid">
                  <label>
                    <span>Your name <i>*</i></span>
                    <input type="text" name="name" autoComplete="name" placeholder="How should we address you?" required maxLength={100} />
                  </label>
                  <label>
                    <span>Email address <i>*</i></span>
                    <input type="email" name="email" autoComplete="email" placeholder="you@company.com" required maxLength={254} />
                  </label>
                  <label>
                    <span>Phone number</span>
                    <input type="tel" name="phone" autoComplete="tel" placeholder="Optional" maxLength={40} />
                  </label>
                  <label>
                    <span>What can we help with? <i>*</i></span>
                    <span className="select-wrap">
                      <select name="service" defaultValue="" required>
                        <option value="" disabled>Select a service</option>
                        {services.map((service) => <option key={service.number} value={service.title}>{service.title}</option>)}
                        <option value="Not sure yet">Not sure yet</option>
                      </select>
                      <ChevronDown size={15} aria-hidden="true" />
                    </span>
                  </label>
                  <label className="form-full">
                    <span>A little about your project <i>*</i></span>
                    <textarea name="message" rows={4} placeholder="What are you looking to make possible?" required maxLength={3000} />
                  </label>
                </div>
                {formError && <p className="form-feedback form-error" role="alert">{formError}</p>}
                {formStatus && <p className="form-feedback form-success" role="status"><Check size={16} />{formStatus}</p>}
                <div className="form-submit-row">
                  <p>Your details stay between us.</p>
                  <button className="button button-primary" type="submit">Prepare email <Send size={15} /></button>
                </div>
                <p className="form-config-note">Sending opens your email app addressed to hello@yourcompany.com. Update the placeholder address before publishing.</p>
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap">
          <div className="footer-main">
            <div className="footer-brand-column">
              <Brand />
              <p>Thoughtful technology and digital experiences, made to move your business forward.</p>
              <a className="footer-cta" href="#contact">Start a conversation <ArrowUpRight size={15} /></a>
            </div>
            <div className="footer-links">
              <div><span className="footer-label">EXPLORE</span>{navigation.map(([label, href]) => <a href={href} key={label}>{label}</a>)}<a href="#contact">Contact</a></div>
              <div><span className="footer-label">WHAT WE DO</span>{services.map((service) => <a href="#services" key={service.number}>{service.title}</a>)}</div>
              <div><span className="footer-label">SAY HELLO</span><a href="mailto:hello@yourcompany.com">hello@yourcompany.com</a><span className="footer-detail">Email address placeholder</span><a href="https://wa.me/?text=Hi%20AmeKa%20Tech" target="_blank" rel="noreferrer">WhatsApp ↗</a></div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} AmeKa Tech. All rights reserved.</span>
            <span className="footer-built">Designed with intent <span>✳</span> built with care</span>
            <div><a href="#privacy-note">Privacy</a><a href="#terms-note">Terms</a><a href="#top">Back to top ↑</a></div>
          </div>
          <div className="footer-legal-notes">
            <p id="privacy-note"><b>Privacy policy:</b> Add your approved privacy notice before collecting customer information.</p>
            <p id="terms-note"><b>Terms &amp; conditions:</b> Add your approved terms before publishing this website.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
