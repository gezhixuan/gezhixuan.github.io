const Arrow = () => <span aria-hidden="true">↗</span>;

export default function Home() {
  return (
    <>
      <header className="site-header">
        <nav className="nav" aria-label="Primary navigation">
          <a className="wordmark" href="#about">Zhixuan Ge</a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#research">Research</a>
            <a href="#experience">Experience</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero" id="about">
          <div className="intro">
            <p className="eyebrow">Hello, I&apos;m</p>
            <h1>Zhixuan Ge</h1>
            <p className="role">Research Assistant</p>
            <p className="lead">
              I am a research assistant working with{" "}
              <a href="https://qiuweipku.github.io/" target="_blank" rel="noreferrer">
                Prof. Wei Qiu
              </a>
              . I&apos;m interested in thoughtful, reliable research at the intersection
              of machine learning and real-world applications.
            </p>
            <div className="link-row" aria-label="Profile links">
              <a href="mailto:zg33@rice.edu">Email <Arrow /></a>
              <a
                href="https://scholar.google.com/citations?view_op=list_works&hl=en&user=9muwQv4AAAAJ"
                target="_blank"
                rel="noreferrer"
              >
                Google Scholar <Arrow />
              </a>
            </div>
          </div>

          <aside className="profile-card" aria-label="Profile card">
            <div className="monogram" aria-label="Zhixuan Ge initials">ZG</div>
            <div className="profile-meta">
              <strong>Zhixuan Ge</strong>
              <span>Research Assistant</span>
              <span>Working with Prof. Wei Qiu</span>
              <a href="mailto:zg33@rice.edu">zg33@rice.edu</a>
            </div>
            <div className="status"><i aria-hidden="true" /> Open to research conversations</div>
          </aside>
        </section>

        <section className="section" id="research">
          <div className="section-number">01</div>
          <div className="section-content">
            <h2>Research</h2>
            <p>
              My current work is guided by curiosity, careful experimentation, and
              a desire to develop methods that are both technically strong and useful
              beyond the lab.
            </p>
            <div className="tags" aria-label="Research themes">
              <span>Machine Learning</span>
              <span>Reliable AI</span>
              <span>Applied Research</span>
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-number">02</div>
          <div className="section-content">
            <h2>Experience</h2>
            <article className="experience-item">
              <div>
                <h3>Research Assistant</h3>
                <p>Prof. Wei Qiu&apos;s Research Group</p>
              </div>
              <time>Current</time>
            </article>
          </div>
        </section>

        <section className="contact" id="contact">
          <p className="eyebrow">Get in touch</p>
          <h2>Let&apos;s talk research.</h2>
          <p>For research conversations and academic inquiries, reach me at</p>
          <a className="contact-link" href="mailto:zg33@rice.edu">zg33@rice.edu <Arrow /></a>
        </section>
      </main>

      <footer>
        <span>© 2026 Zhixuan Ge</span>
        <a href="#about">Back to top ↑</a>
      </footer>
    </>
  );
}
