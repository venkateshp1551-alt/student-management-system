import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  ChevronDown,
  GraduationCap,
  LayoutDashboard,
  Menu,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  Users,
  UserRoundCheck,
  X,
} from 'lucide-react'
import './Home.css'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const features = [
  {
    icon: Users,
    title: 'Student Management',
    description:
      'Keep student profiles, enrollment details, and important records organized in one place.',
    color: 'blue',
  },
  {
    icon: UserRoundCheck,
    title: 'Smart Attendance Tracking',
    description:
      'Give faculty a clear, efficient way to record attendance and help students stay on track.',
    color: 'green',
  },
  {
    icon: BookOpen,
    title: 'Course Management',
    description:
      'Connect courses, departments, faculty, and students with a shared academic workspace.',
    color: 'purple',
  },
  {
    icon: GraduationCap,
    title: 'Academic Records',
    description:
      'Bring marks and academic results together to make progress easier to understand.',
    color: 'orange',
  },
  {
    icon: BarChart3,
    title: 'Performance Analytics',
    description:
      'Turn attendance and academic information into useful, easy-to-read insights.',
    color: 'cyan',
  },
  {
    icon: LayoutDashboard,
    title: 'Centralized Administration',
    description:
      'Help administrators coordinate everyday campus information through one platform.',
    color: 'navy',
  },
]

const benefits = [
  'Centralized information across campus',
  'Less repetitive manual work',
  'Easy attendance monitoring',
  'Clearer academic progress tracking',
  'Secure, role-based access',
]

const performance = [36, 48, 43, 62, 54, 72, 66, 83, 75, 92, 82, 100]

function Brand({ light = false }) {
  return (
    <a className={`brand${light ? ' brand-light' : ''}`} href="#home" aria-label="EduSync home">
      <span className="brand-mark">
        <GraduationCap size={23} strokeWidth={2.2} aria-hidden="true" />
      </span>
      <span className="brand-name">Edu<span>Sync</span></span>
    </a>
  )
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="home-header">
      <div className="home-container nav-inner">
        <Brand />
        <nav
          id="main-navigation"
          className={`main-nav${menuOpen ? ' is-open' : ''}`}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a key={item.label} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a className="nav-mobile-login" href="/login" onClick={closeMenu}>
            Login <ArrowRight size={16} aria-hidden="true" />
          </a>
        </nav>
        <a className="nav-login" href="/login">
          Login <ArrowRight size={16} aria-hidden="true" />
        </a>
        <button
          className="nav-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}

function DashboardPreview() {
  return (
    <div className="preview-wrap" aria-label="Illustrative EduSync dashboard preview">
      <div className="preview-orbit preview-orbit-one" />
      <div className="preview-orbit preview-orbit-two" />
      <div className="dashboard-preview">
        <div className="preview-topbar">
          <div className="preview-brand">
            <span className="preview-brand-icon"><GraduationCap size={15} /></span>
            <span>Campus overview</span>
          </div>
          <div className="preview-avatar">VS</div>
        </div>
        <div className="preview-heading">
          <div>
            <span className="preview-eyebrow">MONDAY, OCTOBER 14</span>
            <h2>Good morning, Venki</h2>
          </div>
          <span className="preview-period"><ChevronDown size={13} /> This semester</span>
        </div>
        <div className="preview-stats">
          <div className="preview-stat">
            <span className="preview-stat-icon students-icon"><Users size={15} /></span>
            <span className="preview-stat-label">Total students</span>
            <strong>2,480</strong>
            <span className="preview-stat-note"><i /> +8.2% this year</span>
          </div>
          <div className="preview-stat">
            <span className="preview-stat-icon faculty-icon"><GraduationCap size={15} /></span>
            <span className="preview-stat-label">Total faculty</span>
            <strong>142</strong>
            <span className="preview-stat-note"><i /> Across 12 departments</span>
          </div>
          <div className="preview-stat">
            <span className="preview-stat-icon attendance-icon"><UserRoundCheck size={15} /></span>
            <span className="preview-stat-label">Attendance rate</span>
            <strong>92.4<span className="preview-percent">%</span></strong>
            <span className="preview-stat-note"><i /> +2.4% this month</span>
          </div>
          <div className="preview-stat">
            <span className="preview-stat-icon courses-icon"><BookOpen size={15} /></span>
            <span className="preview-stat-label">Active courses</span>
            <strong>38</strong>
            <span className="preview-stat-note"><i /> Across 6 semesters</span>
          </div>
        </div>
        <div className="preview-chart-card">
          <div className="preview-chart-head">
            <div>
              <strong>Academic performance</strong>
              <span>Average student results</span>
            </div>
            <span className="preview-chart-value">78.6% <small>+5.1%</small></span>
          </div>
          <div className="preview-chart">
            <div className="chart-y-labels" aria-hidden="true">
              <span>100</span><span>75</span><span>50</span><span>25</span>
            </div>
            <div className="chart-plot">
              <div className="chart-grid-lines"><i /><i /><i /><i /></div>
              <svg viewBox="0 0 480 126" preserveAspectRatio="none" role="img" aria-label="Illustrative upward trend in academic performance over 12 months">
                <defs>
                  <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity=".2" />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  className="chart-area"
                  d={`M 0 126 ${performance.map((value, index) => `L ${(index / (performance.length - 1)) * 480} ${126 - value}`).join(' ')} L 480 126 Z`}
                />
                <polyline
                  className="chart-line"
                  points={performance.map((value, index) => `${(index / (performance.length - 1)) * 480},${126 - value}`).join(' ')}
                />
              </svg>
              <div className="chart-x-labels" aria-hidden="true">
                <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Dec</span>
              </div>
            </div>
          </div>
        </div>
        <span className="preview-disclaimer">Illustrative sample data · Not live institution data</span>
      </div>
      <div className="preview-float-chip">
        <span className="float-chip-icon"><Check size={15} /></span>
        <span><strong>All in sync</strong><small>One connected campus</small></span>
      </div>
    </div>
  )
}

function SectionHeading({ eyebrow, title, description, centered = true }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`}>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function Home() {
  const [formNotice, setFormNotice] = useState(false)

  function handleContactSubmit(event) {
    event.preventDefault()
    setFormNotice(true)
  }

  return (
    <div className="home-page" id="home">
      <Navbar />
      <main>
        <section className="home-hero">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="home-container hero-layout">
            <div className="hero-copy">
              <div className="hero-kicker"><Sparkles size={15} /> A smarter way to run your campus</div>
              <h1>One Campus.<br />One Platform.<br /><span>Complete Academic Management.</span></h1>
              <p className="hero-description">
                Transform your institution with EduSync. Manage student profiles, monitor attendance,
                organize courses and track academic performance through one centralized platform.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary btn-lg" href="/login">
                  Get Started <ArrowRight size={18} />
                </a>
                <a className="btn btn-outline btn-lg hero-explore" href="#features">
                  Explore Features <ArrowDown size={17} />
                </a>
              </div>
              <div className="hero-assurance">
                <span className="assurance-icon"><ShieldCheck size={17} /></span>
                <span>Designed for your whole campus community</span>
              </div>
            </div>
            <DashboardPreview />
          </div>
          <a className="hero-scroll" href="#features" aria-label="Scroll to features">
            <span>Discover EduSync</span><ArrowDown size={15} />
          </a>
        </section>

        <section className="features-section home-section" id="features">
          <div className="home-container">
            <SectionHeading
              eyebrow="Built for campus life"
              title="Everything Your Institution Needs"
              description="One thoughtful platform to bring the everyday essentials of academic management together."
            />
            <div className="features-grid">
              {features.map(({ icon: Icon, title, description, color }, index) => (
                <article className="feature-card" key={title} style={{ '--card-index': index }}>
                  <div className={`feature-icon feature-icon-${color}`}><Icon size={22} strokeWidth={1.9} /></div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <a href="/login" className="feature-link" aria-label={`Explore ${title}`}>
                    Explore <ArrowRight size={15} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="workflow-section home-section">
          <div className="home-container">
            <SectionHeading
              eyebrow="A connected community"
              title="Simple for every role"
              description="A clear workflow helps each member of your institution focus on what matters."
            />
            <div className="workflow-grid">
              <article className="workflow-step">
                <span className="step-number">01</span>
                <div className="step-icon"><LayoutDashboard size={23} /></div>
                <h3>Set up your institution</h3>
                <p>Administrators organize campus profiles, departments, courses, and academic information.</p>
                <span className="step-role">For administrators</span>
              </article>
              <div className="workflow-connector"><ArrowRight size={19} /></div>
              <article className="workflow-step">
                <span className="step-number">02</span>
                <div className="step-icon"><UserRoundCheck size={23} /></div>
                <h3>Manage the classroom</h3>
                <p>Faculty take attendance and maintain course-related academic records in one place.</p>
                <span className="step-role">For faculty</span>
              </article>
              <div className="workflow-connector"><ArrowRight size={19} /></div>
              <article className="workflow-step">
                <span className="step-number">03</span>
                <div className="step-icon"><BarChart3 size={23} /></div>
                <h3>Follow your progress</h3>
                <p>Students review their courses, attendance, and academic progress with greater clarity.</p>
                <span className="step-role">For students</span>
              </article>
            </div>
          </div>
        </section>

        <section className="about-section home-section" id="about">
          <div className="home-container about-layout">
            <div className="about-visual">
              <div className="about-visual-backdrop" />
              <div className="about-window">
                <div className="about-window-top"><span /><span /><span /><i>edusync / campus</i></div>
                <div className="about-window-content">
                  <div className="about-mini-sidebar"><b /><i /><i /><i /><i /></div>
                  <div className="about-mini-main">
                    <span className="about-mini-label">CAMPUS AT A GLANCE</span>
                    <strong>Good things happen when<br />everything works together.</strong>
                    <div className="about-mini-cards"><i /><i /><i /></div>
                    <div className="about-mini-lines"><i /><i /><i /><i /></div>
                  </div>
                </div>
              </div>
              <div className="about-visual-badge"><Users size={17} /><span>One connected community</span></div>
            </div>
            <div className="about-copy">
              <span className="section-eyebrow">Why EduSync</span>
              <h2>Bring your campus into sync.</h2>
              <p>
                Educational institutions often manage student data, attendance, and academic records
                through separate systems. That can make routine coordination harder than it needs to be.
              </p>
              <p>
                EduSync provides one centralized platform connecting administrators, faculty, and
                students—so essential academic information is easier to organize, access, and understand.
              </p>
              <a className="text-link" href="#benefits">See how it helps <ArrowRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="benefits-section home-section" id="benefits">
          <div className="home-container benefits-layout">
            <div className="benefits-copy">
              <span className="section-eyebrow">Made for momentum</span>
              <h2>More clarity for your campus. More time for what matters.</h2>
              <p>Replace disconnected processes with a shared view of the academic journey.</p>
              <a className="btn btn-primary" href="/login">Get started with EduSync <ArrowRight size={17} /></a>
            </div>
            <div className="benefits-list">
              {benefits.map((benefit, index) => (
                <div className="benefit-item" key={benefit}>
                  <span className="benefit-check"><Check size={17} /></span>
                  <span>{benefit}</span>
                  <span className="benefit-index">0{index + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section home-section" id="contact">
          <div className="home-container contact-layout">
            <div className="contact-copy">
              <span className="section-eyebrow">Let’s connect</span>
              <h2>Have a question about EduSync?</h2>
              <p>Send a note to our team. The contact form is ready for backend integration.</p>
              <div className="contact-note"><MessageSquareText size={18} /><span>We’re building a better campus experience, together.</span></div>
            </div>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="contact-form-row">
                <label className="form-group">
                  <span className="form-label">Name</span>
                  <input className="input" type="text" name="name" placeholder="Your name" autoComplete="name" required />
                </label>
                <label className="form-group">
                  <span className="form-label">Email</span>
                  <input className="input" type="email" name="email" placeholder="you@institution.edu" autoComplete="email" required />
                </label>
              </div>
              <label className="form-group">
                <span className="form-label">Message</span>
                <textarea className="textarea" name="message" placeholder="How can we help?" required />
              </label>
              {formNotice && (
                <p className="contact-form-notice" role="status">
                  Thanks for your interest. This demo form does not send messages yet; backend integration is pending.
                </p>
              )}
              <button className="btn btn-primary contact-submit" type="submit">
                Submit message <ArrowRight size={17} />
              </button>
              <span className="contact-form-footnote">Your message will not be sent from this demo.</span>
            </form>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <div className="home-container">
          <div className="footer-main">
            <div className="footer-brand-block">
              <Brand light />
              <p>One campus. One platform. Complete academic management.</p>
            </div>
            <div className="footer-links">
              <div>
                <h3>Explore</h3>
                <a href="#home">Home</a>
                <a href="#features">Features</a>
                <a href="#about">About EduSync</a>
                <a href="#contact">Contact</a>
              </div>
              <div>
                <h3>Platform</h3>
                <a href="#features">Student management</a>
                <a href="#features">Attendance</a>
                <a href="#features">Academic records</a>
                <a href="/login">Sign in</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} EduSync. Built for a smarter campus.</span>
            <span className="footer-project"><span /> Hackathon project · Academic management platform</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home
