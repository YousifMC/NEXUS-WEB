import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import GooeyNav from './components/GooeyNav';
import GhostFibers from './components/GhostFibers';
import ParticleText from './components/ParticleText';
import './styles.css';

function AmbientFibers() {
  const canvasRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const heroHeight = document.querySelector('.hero')?.getBoundingClientRect().height ?? window.innerHeight;
      const scrolled = window.scrollY >= heroHeight;
      setVisible(scrolled);
      document.body.classList.toggle('has-scrolled', scrolled);
    };
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let raf;
    let time = 0;
    let pointer = { x: -1000, y: -1000 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.004;

      const glow = ctx.createRadialGradient(width * 0.72, height * 0.46, 0, width * 0.72, height * 0.46, width * 0.48);
      glow.addColorStop(0, 'rgba(0, 247, 255, 0.13)');
      glow.addColorStop(0.45, 'rgba(0, 107, 171, 0.045)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      for (let ribbon = 0; ribbon < 7; ribbon++) {
        ctx.beginPath();
        const base = height * (0.18 + ribbon * 0.105);
        for (let x = -40; x <= width + 40; x += 14) {
          const y =
            base +
            Math.sin(x * 0.0042 + time * (1.15 + ribbon * 0.06) + ribbon) * (58 + ribbon * 4) +
            Math.cos(x * 0.009 - time * 0.7 + ribbon * 1.7) * 18;
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const repel = distance < 180 ? (180 - distance) * 0.28 : 0;
          const adjustedY = y + (distance ? (dy / distance) * repel : 0);
          if (x === -40) ctx.moveTo(x, adjustedY);
          else ctx.lineTo(x, adjustedY);
        }
        ctx.strokeStyle = ribbon % 2
          ? `rgba(60, 64, 225, ${0.07 + ribbon * 0.012})`
          : `rgba(6, 182, 212, ${0.09 + ribbon * 0.012})`;
        ctx.lineWidth = ribbon === 3 ? 1.8 : 0.7;
        ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', updateVisibility);
      document.body.classList.remove('has-scrolled');
    };
  }, []);

  return <canvas ref={canvasRef} className={`ambient-fibers ${visible ? 'is-visible' : ''}`} aria-hidden="true" />;
}

function Icon({ name }) {
  const icons = {
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    mic: <><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3M8 22h8"/></>,
    image: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/></>,
    chat: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"/><path d="M8 9h8M8 13h5"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor"/></>,
    github: <><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.1.5S18 0 15 1.8a13.4 13.4 0 0 0-7 0C5 0 3.9.5 3.9.5A5 5 0 0 0 3.7 4a5.4 5.4 0 0 0-1.5 3.8c0 5.3 3.5 6.5 6.8 7A4.8 4.8 0 0 0 8 18v4"/><path d="M8 19c-3 .9-3-1.5-4-2"/></>,
    x: <><path d="M4 4l16 16M20 4 4 20"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>;
}

function BentoCard({
  className = '',
  eyebrow,
  title,
  children,
  accent = false
}: {
  className?: string;
  eyebrow?: string;
  title?: string;
  children?: React.ReactNode;
  accent?: boolean;
}) {
  const cardRef = useRef(null);
  const onMove = (event) => {
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <article ref={cardRef} onPointerMove={onMove} className={`bento-card ${className} ${accent ? 'accent' : ''}`}>
      <div className="bento-glow" aria-hidden="true" />
      {eyebrow && <div className="card-eyebrow"><span />{eyebrow}</div>}
      {title && <h3>{title}</h3>}
      {children}
    </article>
  );
}

function App() {
  return (
    <main>
      <AmbientFibers />
      <header className="topbar">
        <a className="brand" href="#overview" aria-label="Nexus home">
          <img src="/logo-upscaled.png" alt="" />
          <span>NEXUS</span>
        </a>
        <GooeyNav
          items={[
            { label: 'Overview', href: '#overview' },
            { label: 'Fusion', href: '#product' },
            { label: 'Team', href: '#team' },
            { label: 'Stats', href: '#stats' }
          ]}
          initialActiveIndex={0}
          theme="dark"
          color="#67edff"
          activeTextColor="#07111f"
          size="md"
          frame
          particleCount={15}
          spread={56}
          animationTime={600}
          timeVariance={300}
          gooeyness={0.5}
          wobble={0.5}
          hoverEffect
          className="gooey-nav-component"
        />
        <a className="top-cta" href="#product">Explore Fusion <Icon name="arrow" /></a>
      </header>

      <section className="hero" id="overview">
        <div className="hero-ghost-wrap" aria-hidden="true">
          <GhostFibers
            glowColor="#06b6d4"
            layers={3}
            twist={1.2}
            threads={72}
            fiberStyle="dots"
            depthOfField={0.85}
            hoverEffect="focus"
            intro
            mouseInteraction
            lineColor="#3c40e1"
            secondaryColor="#0006ff"
            gradient="depth"
            waves={1}
            volume={0.7}
            spread={1}
            scale={1}
            rotation={18}
            perspective={0.65}
            density={1}
            thickness={1}
            tips={0}
            foldGlow={1}
            speed={0.5}
            flow={0.4}
            rollSpeed={0.15}
            focusDepth={0}
            particles={0.5}
            sparkle={0.5}
            glow={0.8}
            brightness={1}
            vignette={0.3}
            grain={0.06}
            mouseStrength={1}
            pulseOnClick
            lightMode={false}
            className="hero-ghost"
          />
        </div>
        <div className="hero-copy">
          <div className="status-pill"><span /> Nexus Intelligence / 2026</div>
          <h1>Healthcare,<br /><em>reimagined.</em></h1>
          <p className="hero-lede">Meet Nexus Fusion — a multilingual AI dermatologist that listens, understands, and reads the visual details that matter.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#product">Discover Nexus Fusion <Icon name="arrow" /></a>
            <a className="text-button" href="#team">Meet the team <span>↗</span></a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Nexus Fusion interface preview">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="medical-core">
            <img src="/logo-upscaled.png" alt="Nexus Medical AI logo" />
          </div>
          <div className="data-chip chip-one"><span>Precision</span><strong>98%</strong></div>
          <div className="data-chip chip-two"><span>Vision samples</span><strong>5M+</strong></div>
          <div className="voice-wave" aria-hidden="true">
            {[12, 25, 38, 18, 48, 30, 56, 34, 20, 42, 16].map((height, i) => <i key={i} style={{ height }} />)}
          </div>
        </div>
      </section>

      <section className="particle-section" aria-label="Nexus">
        <ParticleText
          text="Nexus"
          particleSize={2.2}
          density={6}
          color="currentColor"
          highlightColor="#3ac0ed"
          highlightMode="motion"
          shape="square"
          intro="scan"
          scatter={180}
          gatherDuration={1800}
          stagger={570}
          clickBurst
          burstStrength={0.8}
          pointerRepel={24}
          repelRadius={95}
          idleDrift={0.7}
          trigger="mount"
          fontSize="clamp(3.5rem, 13vw, 9rem)"
          fontWeight={900}
          fontFamily="inherit"
          glow
          className="particle-canvas-component"
        />
        <p>Beyond The Ordinary</p>
      </section>

      <section className="content-section product-section" id="product">
        <div className="section-heading">
          <div>
            <span className="section-index">01 / FUSION</span>
            <h2>One intelligent<br />care companion.</h2>
          </div>
          <p>Built to combine what people say, how they speak, and what the camera sees — in one continuous conversation.</p>
        </div>

        <div className="bento-grid">
          <BentoCard className="card-wide" eyebrow="CONVERSATIONAL AI" title="Speak naturally. In any language." accent>
            <p>Native-language voice recognition turns every concern into a clear, contextual conversation.</p>
            <div className="voice-visual"><Icon name="mic" /><div className="voice-lines"><i /><i /><i /><i /><i /></div><span>Listening...</span></div>
          </BentoCard>
          <BentoCard className="card-vision" eyebrow="NEXUS VISION" title="Show. Scan. Understand.">
            <div className="scan-visual">
              <div className="scan-frame"><div className="scan-line" /><span>Analyzing</span></div>
              <div className="vision-data"><span>Visual confidence</span><strong>98.4%</strong></div>
            </div>
          </BentoCard>
          <BentoCard className="card-chat" eyebrow="TEXT + VOICE" title="A conversation that adapts">
            <div className="chat-preview">
              <div className="chat-row user"><span>You</span><p>I noticed an irritated patch.</p></div>
              <div className="chat-row ai"><span>Fusion</span><p>Upload a photo and describe how it feels.</p></div>
            </div>
          </BentoCard>
          <BentoCard className="card-training" eyebrow="TRAINED INTELLIGENCE" title="5 million+ visual samples">
            <div className="sample-map" aria-hidden="true">{Array.from({ length: 45 }, (_, i) => <i key={i} />)}</div>
          </BentoCard>
          <BentoCard className="card-globe" eyebrow="ACCESSIBLE CARE" title="Designed for more voices">
            <div className="globe-icon"><Icon name="globe" /></div>
          </BentoCard>
        </div>
      </section>

      <section className="content-section stats-section" id="stats">
        <div className="stat-lead">
          <span className="section-index">02 / PERFORMANCE</span>
          <h2>Precision you can<br />build trust on.</h2>
        </div>
        <div className="stats-grid">
          <div className="stat"><strong>98<span>%</span></strong><p>Precision in disease detection and treatment guidance</p></div>
          <div className="stat"><strong>5M<span>+</span></strong><p>Clinical and diagnostic samples used to train Nexus Vision</p></div>
          <div className="stat"><strong>1</strong><p>Unified experience across text, voice, images, and language</p></div>
        </div>
      </section>

      <section className="content-section team-section" id="team">
        <div className="section-heading">
          <div>
            <span className="section-index">03 / THE TEAM</span>
            <h2>Built by people<br />who look closer.</h2>
          </div>
          <p>A multidisciplinary team bringing artificial intelligence, clinical ambition, and thoughtful design together.</p>
        </div>

        <div className="team-grid">
          <BentoCard className="team-card" eyebrow="AI / RESEARCH">
            <div className="team-mark"><span>NX</span></div>
            <h3>Research & Intelligence</h3>
            <p>Vision models, language systems, and responsible diagnosis.</p>
          </BentoCard>
          <BentoCard className="team-card" eyebrow="ENGINEERING">
            <div className="team-mark cyan"><span>&lt;/&gt;</span></div>
            <h3>Product Engineering</h3>
            <p>Native experiences across voice, text, and visual inputs.</p>
          </BentoCard>
          <BentoCard className="team-card" eyebrow="CLINICAL / DESIGN">
            <div className="team-mark outline"><Icon name="shield" /></div>
            <h3>Clinical & Experience</h3>
            <p>Human-centered care, safety, and product craft.</p>
          </BentoCard>
        </div>
      </section>

      <footer>
        <div className="footer-brand">
          <img src="/logo-upscaled.png" alt="" />
          <div><strong>NEXUS</strong><span>MEDICAL AI</span></div>
        </div>
        <div className="social-loop" aria-label="Social links">
          <div className="loop-track">
            {[0, 1].map((repeat) => (
              <React.Fragment key={repeat}>
                <a href="#" aria-label="Instagram"><Icon name="instagram" /><span>Instagram</span></a>
                <a href="#" aria-label="GitHub"><Icon name="github" /><span>GitHub</span></a>
                <a href="#" aria-label="X"><Icon name="x" /><span>X / Twitter</span></a>
                <a href="mailto:" aria-label="Email"><Icon name="mail" /><span>Gmail</span></a>
              </React.Fragment>
            ))}
          </div>
        </div>
        <p className="copyright">© 2026 Nexus. Beyond The Ordinary.</p>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
