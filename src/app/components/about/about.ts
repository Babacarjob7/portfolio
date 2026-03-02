import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section id="about">
      <div class="container">
        <div class="about-grid">
          <div class="about-left">
            <div class="photo-card">
              <div class="photo-initials">PBD</div>
              <div class="photo-badge">
                <span>🇸🇳</span> Dakar, Sénégal
              </div>
            </div>
            <div class="info-list">
              <div class="info-item">
                <span class="info-icon">📧</span>
                <span>jobbabacar52&#64;gmail.com</span>
              </div>
              <div class="info-item">
                <span class="info-icon">📱</span>
                <span>+221 76 413 72 32</span>
              </div>
              <div class="info-item">
                <span class="info-icon">💻</span>
                <a href="https://github.com/BabacarJob" target="_blank">github.com/BabacarJob</a>
              </div>
              <div class="info-item">
                <span class="info-icon">📍</span>
                <span>Mermoz, Dakar</span>
              </div>
            </div>
          </div>
          <div class="about-right">
            <span class="tag">À propos</span>
            <h2 class="title">Développeur Web &<br>Spécialiste Réseaux</h2>
            <p>
              Passionné par le numérique depuis le lycée, j'ai construit un
              profil hybride rare : développeur web fullstack et technicien
              réseaux. Cette double compétence me permet de comprendre
              les projets dans leur globalité — de l'infrastructure à l'interface.
            </p>
            <p>
              Déterminé, rigoureux et autonome, je conçois des solutions
              digitales fiables et performantes, avec une attention particulière
              à l'architecture, la sécurité et l'expérience utilisateur.
            </p>
            <div class="about-languages">
              <h4>Langues</h4>
              <div class="lang-grid">
                <div class="lang-item">
                  <div class="lang-flag">🇸🇳</div>
                  <div>
                    <strong>Wolof</strong>
                    <span>Bilingue</span>
                  </div>
                </div>
                <div class="lang-item">
                  <div class="lang-flag">🇫🇷</div>
                  <div>
                    <strong>Français</strong>
                    <span>Bilingue</span>
                  </div>
                </div>
                <div class="lang-item">
                  <div class="lang-flag">🇬🇧</div>
                  <div>
                    <strong>Anglais</strong>
                    <span>Intermédiaire</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="about-interests">
              <h4>Centres d'intérêt</h4>
              <div class="interest-tags">
                <span>⚽ Football</span>
                <span>🚴 Vélo</span>
                <span>🏊 Natation</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    section { background: var(--bg-alt); }
    .about-grid {
      display: grid; grid-template-columns: 360px 1fr; gap: 80px; align-items: start;
    }
    .photo-card {
      background: white; border-radius: 16px; padding: 40px 24px;
      box-shadow: var(--shadow); text-align: center; margin-bottom: 20px;
    }
    .photo-initials {
      width: 120px; height: 120px; border-radius: 50%;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      display: flex; align-items: center; justify-content: center;
      font-family: var(--font-display); font-size: 32px;
      color: var(--accent); margin: 0 auto 20px;
    }
    .photo-badge {
      display: inline-block; padding: 8px 20px;
      background: var(--accent-light); border: 1px solid rgba(201,168,76,0.2);
      border-radius: 100px; font-size: 13px; font-weight: 500; color: var(--primary);
    }
    .info-list {
      display: flex; flex-direction: column; gap: 12px;
    }
    .info-item {
      display: flex; align-items: center; gap: 12px;
      padding: 12px 16px; background: white; border-radius: 10px;
      border: 1px solid var(--border);
      font-size: 14px; color: var(--text-muted);
      a { color: var(--secondary); font-weight: 500; }
    }
    .info-icon { font-size: 16px; }
    .about-right p {
      color: var(--text-muted); line-height: 1.8; margin-bottom: 20px; font-size: 16px;
    }
    h4 {
      font-size: 13px; font-weight: 600; letter-spacing: 2px;
      text-transform: uppercase; color: var(--text-muted); margin-bottom: 16px;
    }
    .about-languages { margin: 32px 0; padding: 24px; background: white; border-radius: 12px; border: 1px solid var(--border); }
    .lang-grid { display: flex; gap: 20px; flex-wrap: wrap; }
    .lang-item {
      display: flex; align-items: center; gap: 12px;
      div { display: flex; flex-direction: column; }
      strong { font-size: 14px; font-weight: 600; color: var(--primary); }
      span { font-size: 12px; color: var(--text-muted); }
    }
    .lang-flag { font-size: 28px; }
    .about-interests { margin-top: 0; }
    .interest-tags { display: flex; gap: 10px; flex-wrap: wrap; }
    .interest-tags span {
      padding: 8px 18px; background: white;
      border: 1px solid var(--border); border-radius: 100px;
      font-size: 14px; font-weight: 500; color: var(--text-muted);
    }
    @media(max-width: 900px) {
      .about-grid { grid-template-columns: 1fr; }
      .about-left { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    }
    @media(max-width: 600px) {
      .about-left { grid-template-columns: 1fr; }
    }
  `]
})
export class AboutComponent {}