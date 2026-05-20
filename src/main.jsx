import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  BarChart3,
  Bot,
  BrainCircuit,
  Building2,
  CheckCircle2,
  Cloud,
  Database,
  FileSearch,
  GitBranch,
  LineChart,
  LockKeyhole,
  Mail,
  MapPin,
  MessageCircle,
  Network,
  Phone,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import './styles.css';

const services = [
  {
    icon: Database,
    title: 'Data Engineering',
    text: 'Reliable data pipelines, ETL and ELT modernization, data lakehouse architecture, and production-grade data operations.',
  },
  {
    icon: BarChart3,
    title: 'Analytics and BI',
    text: 'Executive dashboards, operational reporting, self-service analytics, KPI design, and decision-ready business intelligence.',
  },
  {
    icon: BrainCircuit,
    title: 'AI and ML Solutions',
    text: 'Predictive models, document intelligence, AI assistants, retrieval systems, and automation that fits real business workflows.',
  },
  {
    icon: GitBranch,
    title: 'Enterprise Integration',
    text: 'ERP, CRM, SaaS, API, and database integrations that connect business systems without fragile manual workarounds.',
  },
  {
    icon: Cloud,
    title: 'Cloud Data Platforms',
    text: 'Architecture and implementation across modern cloud data stacks, including scalable storage, compute, security, and monitoring.',
  },
  {
    icon: ShieldCheck,
    title: 'Governance and Security',
    text: 'Practical data governance, role-based access, auditability, privacy controls, and responsible AI practices.',
  },
];

const aiCapabilities = [
  'AI readiness assessment and roadmap',
  'Custom internal chatbots and copilots',
  'Document search, summarization, and extraction',
  'Forecasting, scoring, and anomaly detection',
  'Workflow automation with human review',
  'Responsible AI controls and adoption planning',
];

const dataCapabilities = [
  'Data warehouse and lakehouse modernization',
  'Source system integration and data modeling',
  'Data quality, lineage, and reconciliation',
  'Near real-time reporting pipelines',
  'Master data and reference data management',
  'BI dashboards for finance, operations, and leadership',
];

const industries = ['Healthcare', 'Finance', 'Retail', 'Manufacturing', 'Logistics', 'Professional Services'];

const process = [
  {
    step: '01',
    title: 'Assess',
    text: 'Understand business goals, data sources, pain points, security needs, and the practical value case.',
  },
  {
    step: '02',
    title: 'Architect',
    text: 'Design the platform, integrations, data model, automation flow, and delivery roadmap.',
  },
  {
    step: '03',
    title: 'Implement',
    text: 'Build iteratively with production quality, measurable checkpoints, and clear handoff.',
  },
  {
    step: '04',
    title: 'Optimize',
    text: 'Improve performance, reliability, usage, governance, and long-term maintainability.',
  },
];

const storyPoints = [
  {
    title: '20+ years of enterprise delivery',
    text: 'Strategy, architecture, and implementation across complex technology landscapes.',
  },
  {
    title: 'Data platform depth',
    text: 'Data warehouses, BI frameworks, and data science models built for decision-making.',
  },
  {
    title: 'AI-ready foundations',
    text: 'Governed, high-quality data that can support automation, prediction, and copilots.',
  },
  {
    title: 'Operational reliability',
    text: 'System administration, testing, and support to keep production environments stable.',
  },
];

function App() {
  return (
    <main>
      <header className="nav-shell">
        <a className="brand" href="#top" aria-label="NexIntegrate home">
          <span className="brand-mark">NX</span>
          <span>NexIntegrate</span>
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#ai">AI</a>
          <a href="#data">Data</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href="#contact">
          <span>Consultation</span>
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </header>

      <section id="top" className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">Data, AI, and enterprise integration consulting</p>
          <h1>NexIntegrate</h1>
          <p className="hero-copy">
            Build trusted data foundations, modern analytics, intelligent automation, and integrated enterprise systems
            that move from strategy to production.
          </p>
          <div className="hero-actions">
            <a className="primary-btn" href="#contact">
              <span>Schedule a Data and AI Consultation</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="secondary-btn" href="#services">Explore services</a>
          </div>
        </div>
      </section>

      <section className="proof-strip" aria-label="Core capabilities">
        <div>
          <strong>Data Platforms</strong>
          <span>Warehouses, lakehouses, pipelines</span>
        </div>
        <div>
          <strong>AI Enablement</strong>
          <span>Assistants, automation, analytics</span>
        </div>
        <div>
          <strong>Integration</strong>
          <span>ERP, CRM, SaaS, APIs</span>
        </div>
        <div>
          <strong>Governance</strong>
          <span>Security, quality, controls</span>
        </div>
      </section>

      <section className="story-section">
        <div className="section-heading align-left story-intro">
          <p className="eyebrow">Our Story</p>
          <h2>Built from enterprise integration, now focused on data and AI outcomes</h2>
          <p>
            NexIntegrate started with deep work in strategic planning, enterprise architecture, ERP and CRM systems,
            OLTP environments, and Big Data platforms. That foundation evolved into a practice centered on turning
            enterprise data into a usable asset for analytics, forecasting, automation, and AI.
          </p>
        </div>
        <div className="story-panel">
          <div className="story-lead">
            <Database size={24} aria-hidden="true" />
            <div>
              <strong>From systems to intelligence</strong>
              <span>
                We connect the operational layer to the analytical layer, then shape the data for modern AI use cases.
              </span>
            </div>
          </div>
          <div className="story-grid">
            {storyPoints.map((point) => (
              <article className="story-card" key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="section-heading">
          <p className="eyebrow">Services</p>
          <h2>Practical technology delivery for data-driven organizations</h2>
          <p>
            NexIntegrate helps companies modernize fragmented systems, improve reporting confidence, and apply AI where
            it can create measurable business value.
          </p>
        </div>
        <div className="service-grid">
          {services.map(({ icon: Icon, title, text }) => (
            <article className="service-card" key={title}>
              <div className="icon-box">
                <Icon size={22} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="ai" className="feature-band ai-band">
        <div className="feature-media" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80"
            alt=""
          />
        </div>
        <div className="feature-copy">
          <p className="eyebrow">AI Solutions</p>
          <h2>Move AI from experimentation to useful business capability</h2>
          <p>
            We focus on secure, workflow-aware AI adoption: copilots, document intelligence, predictive analytics, and
            automation that works with your data, systems, and compliance needs.
          </p>
          <ul className="check-list">
            {aiCapabilities.map((item) => (
              <li key={item}>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="data" className="split-section">
        <div className="section-heading align-left">
          <p className="eyebrow">Data Solutions</p>
          <h2>Turn scattered data into trusted operational intelligence</h2>
          <p>
            Strong AI starts with strong data. We design and build the pipelines, models, dashboards, and controls that
            make information accurate, available, and usable.
          </p>
        </div>
        <div className="capability-panel">
          {dataCapabilities.map((item, index) => {
            const icons = [Database, Network, FileSearch, LineChart, Building2, Workflow];
            const Icon = icons[index];
            return (
              <div className="capability-row" key={item}>
                <Icon size={20} aria-hidden="true" />
                <span>{item}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section muted-section">
        <div className="section-heading">
          <p className="eyebrow">Industries</p>
          <h2>Built for operational complexity</h2>
        </div>
        <div className="industry-grid">
          {industries.map((industry) => (
            <div className="industry-tile" key={industry}>
              <Building2 size={22} aria-hidden="true" />
              <span>{industry}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="process-section">
        <div className="section-heading align-left">
          <p className="eyebrow">Delivery Approach</p>
          <h2>Clear architecture, focused execution, measurable outcomes</h2>
        </div>
        <div className="process-grid">
          {process.map((item) => (
            <article className="process-card" key={item.step}>
              <span>{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="why-band">
        <div>
          <p className="eyebrow">Why NexIntegrate</p>
          <h2>Senior-level guidance for modern data and AI programs</h2>
        </div>
        <div className="why-grid">
          <div>
            <Sparkles size={24} aria-hidden="true" />
            <strong>Business-first AI</strong>
            <span>Use cases are prioritized by operational value, risk, and adoption readiness.</span>
          </div>
          <div>
            <LockKeyhole size={24} aria-hidden="true" />
            <strong>Secure by design</strong>
            <span>Controls, access, governance, and privacy are designed into the solution from the start.</span>
          </div>
          <div>
            <Bot size={24} aria-hidden="true" />
            <strong>Production mindset</strong>
            <span>Solutions are built for maintainability, monitoring, handoff, and long-term ownership.</span>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-copy">
          <p className="eyebrow">Contact</p>
          <h2>Plan your next data or AI initiative</h2>
          <p>
            Share your goals, current systems, and timeline. NexIntegrate can help assess the opportunity, shape the
            roadmap, and deliver the implementation.
          </p>
        </div>
        <div className="contact-panel">
          <a href="mailto:soma@nxintegrate.com">
            <Mail size={20} aria-hidden="true" />
            <span>soma@nxintegrate.com</span>
          </a>
          <a href="tel:+12032150988">
            <Phone size={20} aria-hidden="true" />
            <span>+1 203 215 0988</span>
          </a>
          <a href="https://wa.me/12032150988" target="_blank" rel="noreferrer">
            <MessageCircle size={20} aria-hidden="true" />
            <span>WhatsApp consultation</span>
          </a>
          <div>
            <MapPin size={20} aria-hidden="true" />
            <span>11647 Millennium Pkwy, Plainfield, IL 60585</span>
          </div>
        </div>
      </section>

      <footer>
        <span>© {new Date().getFullYear()} NexIntegrate LLC</span>
        <span>Data, AI, and enterprise integration consulting</span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
