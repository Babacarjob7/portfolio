import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="experience">
      <div class="container">
        <div class="exp-layout">
          <div class="exp-left">
            <span class="tag">Parcours</span>
            <h2 class="title">Expériences &<br>Formation</h2>
            <p class="subtitle">Un profil hybride, solide et polyvalent, construit sur le terrain.</p>
            <div class="exp-summary">
              <div class="sum-item"><strong>2+</strong><span>Ans d'expérience professionnelle</span></div>
              <div class="sum-item"><strong>3</strong><span>Diplômes et certifications</span></div>
            </div>
          </div>
          <div class="exp-right">
            <div class="timeline-section">
              <h3 class="timeline-label">💼 Expériences</h3>
              <div class="timeline">
                <div class="timeline-item" *ngFor="let exp of experiences">
                  <div class="timeline-dot" [style.background]="exp.color"></div>
                  <div class="timeline-content">
                    <div class="timeline-header">
                      <div>
                        <h4>{{ exp.title }}</h4>
                        <p class="company">{{ exp.company }}</p>
                      </div>
                      <span class="period">{{ exp.period }}</span>
                    </div>
                    <ul>
                      <li *ngFor="let task of exp.tasks">{{ task }}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div class="timeline-section">
              <h3 class="timeline-label">🎓 Formation</h3>
              <div class="edu-grid">
                <div class="edu-card" *ngFor="let edu of education">
                  <div class="edu-year">{{ edu.year }}</div>
                  <div>
                    <h4>{{ edu.degree }}</h4>
                    <p>{{ edu.school }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    section { background: white; }
    .exp-layout { display: grid; grid-template-columns: 320px 1fr; gap: 80px; align-items: start; }
    .exp-summary { margin-top: 40px; display: flex; flex-direction: column; gap: 20px; }
    .sum-item {
      display: flex; flex-direction: column;
      strong { font-family: var(--font-display); font-size: 36px; color: var(--accent); }
      span { font-size: 13px; color: var(--text-muted); margin-top: 2px; }
    }
    .timeline-section { margin-bottom: 48px; }
    .timeline-label {
      font-size: 14px; font-weight: 700; color: var(--primary);
      margin-bottom: 24px; padding-bottom: 12px;
      border-bottom: 2px solid var(--border);
    }
    .timeline { display: flex; flex-direction: column; gap: 0; }
    .timeline-item { display: flex; gap: 20px; padding-bottom: 36px; position: relative; }
    .timeline-item::before {
      content: ''; position: absolute; left: 7px; top: 24px;
      bottom: 0; width: 2px; background: var(--border);
    }
    .timeline-item:last-child::before { display: none; }
    .timeline-dot {
      width: 16px; height: 16px; border-radius: 50%;
      flex-shrink: 0; margin-top: 4px; border: 3px solid white;
      box-shadow: 0 0 0 3px var(--border);
    }
    .timeline-content { flex: 1; }
    .timeline-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; flex-wrap: wrap; gap: 8px; }
    h4 { font-size: 16px; font-weight: 700; color: var(--primary); }
    .company { font-size: 13px; color: var(--accent); font-weight: 600; margin-top: 2px; }
    .period {
      font-size: 12px; font-weight: 600; padding: 4px 12px;
      background: var(--bg-alt); border: 1px solid var(--border);
      border-radius: 100px; color: var(--text-muted); white-space: nowrap;
    }
    ul { padding-left: 16px; }
    li { font-size: 14px; color: var(--text-muted); line-height: 1.7; margin-bottom: 6px; }
    .edu-grid { display: flex; flex-direction: column; gap: 16px; }
    .edu-card {
      display: flex; gap: 20px; align-items: flex-start;
      padding: 20px 24px; background: var(--bg-alt);
      border: 1px solid var(--border); border-radius: 12px;
      transition: all 0.2s;
      &:hover { border-color: var(--accent); background: var(--accent-light); }
    }
    .edu-year {
      font-family: var(--font-display); font-size: 20px; font-weight: 700;
      color: var(--accent); min-width: 60px;
    }
    .edu-card h4 { font-size: 15px; font-weight: 700; color: var(--primary); margin-bottom: 4px; }
    .edu-card p { font-size: 13px; color: var(--text-muted); }
    @media(max-width: 900px) {
      .exp-layout { grid-template-columns: 1fr; gap: 40px; }
    }
  `]
})
export class ExperienceComponent {
  experiences = [
    {
      title: 'Développement Web',
      company: 'Defar Sci / Bakeli',
      period: 'Juin – Sept. 2024',
      color: '#C9A84C',
      tasks: [
        'Développement et déploiement de 5 sites One Page optimisés SEO (+15% trafic organique)',
        'Conception de plateformes web sur mesure front-end & back-end (-20% temps de développement)',
        'Intégration APIs sécurisées Supabase & PostgreSQL (100% disponibilité)',
        'Mise en place de designs responsive (+25% satisfaction client)'
      ]
    },
    {
      title: 'Chargé de Réseau & Maintenance',
      company: 'Énergie Rurale Africaine',
      period: 'Fév. – Juin 2022',
      color: '#1B3A5C',
      tasks: [
        'Déploiement réseau Asterisk pour 20 utilisateurs (-30% interruptions téléphoniques)',
        'Configuration et optimisation VLAN Trunk (+20% débit réseau interne)',
        'Gestion et mise en réseau de 10 postes de travail (100% connectivité stable)',
        'Surveillance à distance de 5 centrales solaires (95% incidents résolus en avance)'
      ]
    }
  ];

  education = [
    { year: '2024', degree: 'Licence Développement Web', school: 'International Business School' },
    { year: '2021', degree: 'Licence Réseaux & Télécom', school: 'ISEG' },
    { year: '2017', degree: 'Baccalauréat S2', school: 'Lycée Nelson Mandela' }
  ];
}