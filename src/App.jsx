import { useState } from 'react';
import { motion } from 'framer-motion';
import { PiSparkle, PiEnvelope, PiXLogo, PiArrowSquareOut } from 'react-icons/pi';
import { brand, works, contact } from './data';
import './index.css';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const stagger = { animate: { transition: { staggerChildren: 0.1 } } };

function MaybeLink({ href, children, className, external = true }) {
  if (!href) {
    return (
      <span className={`${className} is-pending`} aria-disabled="true">
        {children}
        <span className="pending-label">準備中</span>
      </span>
    );
  }
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}

// メールアドレスはHTMLやJSの中に「user@domain」の形で置かず、
// クリックされたときに初めて組み立てて表示・mailto: リンクにする（クローラー対策）。
function buildAddress(email) {
  if (!email?.user || !email?.domain) return '';
  return [email.user, String.fromCharCode(64), email.domain].join('');
}

function EmailCard({ email }) {
  const [address, setAddress] = useState('');
  const ready = Boolean(email?.user && email?.domain);

  const card = (
    <>
      <div className="contact-icon-wrapper email-bg">
        <PiEnvelope size={28} />
      </div>
      <div className="contact-info">
        <h3>Email</h3>
        {ready && !address && <p>クリックでアドレスを表示 / Click to show</p>}
        {address && <p>{address}</p>}
      </div>
    </>
  );

  if (!ready) {
    return (
      <span className="glass-panel contact-card is-pending" aria-disabled="true">
        {card}
        <span className="pending-label">準備中</span>
      </span>
    );
  }

  if (address) {
    return (
      <a className="glass-panel contact-card" href={`mailto:${address}`}>
        {card}
        <PiArrowSquareOut size={16} className="contact-arrow" />
      </a>
    );
  }

  return (
    <button
      type="button"
      className="glass-panel contact-card contact-button"
      onClick={() => setAddress(buildAddress(email))}
    >
      {card}
    </button>
  );
}

function Hero() {
  return (
    <section className="hero-section">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="hero-content"
      >
        {brand.logoUrl && (
          <img className="brand-logo" src={brand.logoUrl} alt="" width="800" height="640" />
        )}
        <h1 className="hero-title">
          <span className="text-gradient">{brand.name}</span>
        </h1>
        <p className="hero-subtitle">{brand.tagline}</p>
        <p className="hero-description">{brand.description}</p>
        <p className="hero-description en">{brand.descriptionEn}</p>
      </motion.div>
    </section>
  );
}

function WorkMedia({ media, title }) {
  if (!media) {
    return (
      <div className="work-media-placeholder">
        <span>{title}</span>
      </div>
    );
  }
  if (media.type === 'youtube') {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${media.id}?rel=0`}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }
  if (media.type === 'video') {
    return <video src={media.src} autoPlay loop muted playsInline />;
  }
  return (
    <img
      src={media.src}
      alt={title}
      loading="lazy"
      style={media.fit ? { objectFit: media.fit, background: media.background } : undefined}
    />
  );
}

function WorkCard({ work }) {
  return (
    <motion.article variants={fadeInUp} className="glass-panel work-card">
      <div className="work-media">
        <WorkMedia media={work.media} title={work.title} />
      </div>
      <div className="work-content">
        <div className="card-header">
          <span className="badge">{work.category}</span>
          <span className="year">{work.year}</span>
        </div>
        <h3 className="card-title">
          {work.title}
          {work.subtitle && <span className="title-ja">{work.subtitle}</span>}
        </h3>
        {work.platform && <p className="platform">{work.platform}</p>}
        <p className="description">{work.description}</p>
        {work.descriptionEn && <p className="description en">{work.descriptionEn}</p>}
        {work.credits && <p className="credits">{work.credits}</p>}
        {work.links?.length > 0 && (
          <div className="work-links">
            {work.links.map((link) => (
              <MaybeLink
                key={link.label}
                href={link.url}
                className={`pill-link${link.primary ? ' primary' : ''}`}
              >
                <span>{link.label}</span>
                {link.url && <PiArrowSquareOut size={14} />}
              </MaybeLink>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}

function App() {
  const year = new Date().getFullYear();

  return (
    <div className="app-container">
      <div className="container">
        <Hero />

        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-100px' }}
          variants={stagger}
          className="section"
          id="works"
        >
          <div className="section-title">
            <PiSparkle className="title-icon" />
            <h2>Works</h2>
          </div>
          <p className="section-description">
            akiRAM と soncho の共同制作作品。
            <br />
            <span className="en">Projects made together by akiRAM and soncho.</span>
          </p>
          <div className="works-grid">
            {works.map((work) => (
              <WorkCard key={work.title} work={work} />
            ))}
          </div>
        </motion.section>

        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={stagger}
          className="section"
          id="contact"
        >
          <div className="section-title">
            <PiEnvelope className="title-icon" />
            <h2>Contact</h2>
          </div>
          <p className="section-description">
            作品やお仕事に関するお問い合わせはこちらから。
            <br />
            <span className="en">For inquiries, please contact us below.</span>
          </p>
          <div className="contact-grid">
            <motion.div variants={fadeInUp}>
              <EmailCard email={contact.email} />
            </motion.div>
            {contact.x && (
              <motion.div variants={fadeInUp}>
                <a
                  href={`https://x.com/${contact.x}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel contact-card"
                >
                  <div className="contact-icon-wrapper x-bg">
                    <PiXLogo size={28} />
                  </div>
                  <div className="contact-info">
                    <h3>X</h3>
                    <p>@{contact.x}</p>
                  </div>
                  <PiArrowSquareOut size={16} className="contact-arrow" />
                </a>
              </motion.div>
            )}
          </div>
        </motion.section>

        <footer className="footer">
          <p>© {year} {brand.name}. All rights reserved.</p>
          <p className="footer-links">
            <a
              href="https://github.com/SHIBRAMS/portal/blob/main/LICENSES.md"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              Licenses
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
