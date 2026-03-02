import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section id="home">
      <div class="hero-bg">
        <div class="grid-overlay"></div>
      </div>
      <div class="container hero-content">
        <div class="hero-text">
          <span class="badge">Disponible pour de nouvelles opportunités</span>
          <h1>Papa Babacar<br><span class="accent">Diop</span></h1>
          <p class="role">Développeur Web Fullstack</p>
          <p class="desc">
            Développeur web & spécialiste réseaux, bilingue Français/Wolof.
            Je conçois des solutions digitales performantes — du front-end
            au back-end, avec une architecture fiable et scalable.
          </p>
          <div class="hero-actions">
            <a href="#projects" class="btn-primary">Voir mes projets →</a>
            <a href="#contact" class="btn-ghost">Me contacter</a>
          </div>
          <div class="hero-stats">
            <div class="stat"><strong>2+</strong><span>ans d'exp.</span></div>
            <div class="divider"></div>
            <div class="stat"><strong>5+</strong><span>projets livrés</span></div>
            <div class="divider"></div>
            <div class="stat"><strong>3</strong><span>langues</span></div>
          </div>
        </div>
        <div class="hero-visual">
          <div class="avatar-ring">
            <div class="avatar">PBD</div>
          </div>
          <div class="tech-pills">
            <span>Angular</span>
            <span>Laravel</span>
            <span>Node.js</span>
            <span>PostgreSQL</span>
            <span>TypeScript</span>
          </div>
        </div>
      </div>
      <div class="scroll-hint">
        <div class="scroll-line"></div>
        <span>Défiler</span>
      </div>
    </section>
  `,
  styles: [`
    section {
      min-height: 100vh; position: relative;
      display: flex; align-items: center;
      background: var(--primary); overflow: hidden;
      padding: 0;
    }
    .hero-bg {
      position: absolute; inset: 0;
      background: linear-gradient(135deg, #0D1B2A 0%, #1B3A5C 60%, #0D1B2A 100%);
    }
    .grid-overlay {
      position: absolute; inset: 0;
      background-image:
        linear-gradient(rgba(201,168,76,0.06) 1px, transparent 1px),
        linear-gradient(90deg, rgba(201,168,76,0.06) 1px, transparent 1px);
      background-size: 60px 60px;
    }
    .container { position: relative; z-index: 1; }
    .hero-content {
      display: grid; grid-template-columns: 1fr 1fr;
      gap: 80px; align-items: center; min-height: 100vh;
    }
    .badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: rgba(201,168,76,0.15); border: 1px solid rgba(201,168,76,0.3);
      color: var(--accent); font-size: 13px; font-weight: 500;
      padding: 8px 16px; border-radius: 100px; margin-bottom: 28px;
      &::before { content: ''; width: 8px; height: 8px;
        background: #4ade80; border-radius: 50%; animation: pulse 2s infinite; }
    }
    @keyframes pulse {
      0%,100% { opacity: 1; } 50% { opacity: 0.4; }
    }
    h1 {
      font-family: var(--font-display); font-size: clamp(44px, 6vw, 72px);
      color: white; line-height: 1.1; margin-bottom: 16px;
    }
    .accent { color: var(--accent); }
    .role {
      font-size: 18px; font-weight: 500;
      color: rgba(255,255,255,0.6); margin-bottom: 24px;
      letter-spacing: 1px;
    }
    .desc {
      font-size: 16px; color: rgba(255,255,255,0.55);
      line-height: 1.8; margin-bottom: 36px; max-width: 480px;
    }
    .hero-actions { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 48px; }
    .btn-primary {
      padding: 14px 28px; background: var(--accent); color: var(--primary);
      border-radius: 8px; font-weight: 600; font-size: 15px;
      transition: all 0.2s;
      &:hover { background: #e0bb5e; transform: translateY(-2px); }
    }
    .btn-ghost {
      padding: 14px 28px; border: 1px solid rgba(255,255,255,0.2);
      color: white; border-radius: 8px; font-weight: 500; font-size: 15px;
      transition: all 0.2s;
      &:hover { border-color: rgba(255,255,255,0.5); background: rgba(255,255,255,0.05); }
    }
    .hero-stats {
      display: flex; align-items: center; gap: 28px;
    }
    .stat {
      display: flex; flex-direction: column;
      strong { font-size: 28px; font-weight: 700; color: white; }
      span { font-size: 12px; color: rgba(255,255,255,0.45); margin-top: 2px; }
    }
    .divider { width: 1px; height: 36px; background: rgba(255,255,255,0.15); }
    .hero-visual {
      display: flex; flex-direction: column;
      align-items: center; gap: 32px;
    }
    .avatar-ring {
      width: 240px; height: 240px; border-radius: 50%;
      padding: 4px;
      background: conic-gradient(var(--accent), var(--secondary), var(--accent));
      animation: spin 8s linear infinite;
    }
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    .avatar {
      width: 100%; height: 100%; border-radius: 50%;
      background: var(--secondary);
      display: flex; align-items: center; justify-content: center;
      font-family: var(--font-display); font-size: 36px;
      color: var(--accent); font-weight: 700;
      animation: spin 8s linear infinite reverse;
    }
    .tech-pills {
      display: flex; flex-wrap: wrap; gap: 10px; justify-content: center;
    }
    .tech-pills span {
      padding: 8px 18px; background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.12);
      color: rgba(255,255,255,0.7); border-radius: 100px;
      font-size: 13px; font-weight: 500;
    }
    .scroll-hint {
      position: absolute; bottom: 32px; left: 50%;
      transform: translateX(-50%);
      display: flex; flex-direction: column; align-items: center; gap: 8px;
      span { color: rgba(255,255,255,0.3); font-size: 11px; letter-spacing: 2px; text-transform: uppercase; }
    }
    .scroll-line {
      width: 1px; height: 48px;
      background: linear-gradient(to bottom, rgba(201,168,76,0.6), transparent);
      animation: scrollAnim 1.5s infinite;
    }
    @keyframes scrollAnim {
      0% { transform: scaleY(0); transform-origin: top; }
      50% { transform: scaleY(1); transform-origin: top; }
      51% { transform: scaleY(1); transform-origin: bottom; }
      100% { transform: scaleY(0); transform-origin: bottom; }
    }
    @media(max-width: 768px) {
      .hero-content { grid-template-columns: 1fr; gap: 40px; padding-top: 100px; }
      .hero-visual { display: none; }
    }
  `]
})
export class HeroComponent {} 