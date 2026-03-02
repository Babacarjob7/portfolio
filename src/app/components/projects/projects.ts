import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="projects">
      <div class="container">
        <div class="section-header">
          <span class="tag">Projets</span>
          <h2 class="title">Réalisations</h2>
          <p class="subtitle">Sélection de projets personnels et professionnels.</p>
        </div>
        <div class="projects-grid">
          <div class="project-card" *ngFor="let p of projects; let i = index">
            <div class="project-num">0{{ i + 1 }}</div>
            <div class="project-body">
              <div class="project-type">{{ p.type }}</div>
              <h3>{{ p.title }}</h3>
              <p>{{ p.desc }}</p>
              <div class="project-stack">
                <span *ngFor="let t of p.stack">{{ t }}</span>
              </div>
            </div>
            <div class="project-footer">
              <a [href]="p.link" target="_blank" *ngIf="p.link">
                Voir le code →
              </a>
              <span class="project-badge" [class]="p.status">{{ p.statusLabel }}</span>
            </div>
          </div>
        </div>
        <div class="github-cta">
          <p>Voir plus de projets sur</p>
          <a href="https://github.com/BabacarJob" target="_blank" class="github-btn">
            <span>⚡</span> github.com/BabacarJob
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    section { background: var(--bg-alt); }
    .section-header { margin-bottom: 60px; }
    .projects-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px;
      margin-bottom: 48px;
    }
    .project-card {
      background: white; border: 1px solid var(--border); border-radius: 16px;
      padding: 32px; display: flex; flex-direction: column; gap: 20px;
      transition: all 0.3s var(--ease);
      &:hover { border-color: var(--accent); box-shadow: var(--shadow-lg); transform: translateY(-4px); }
    }
    .project-num {
      font-family: var(--font-display); font-size: 48px; font-weight: 700;
      color: var(--accent); line-height: 1; opacity: 0.6;
    }
    .project-type {
      font-size: 11px; font-weight: 600; letter-spacing: 2px;
      text-transform: uppercase; color: var(--text-muted); margin-bottom: 8px;
    }
    h3 { font-size: 20px; font-weight: 700; color: var(--primary); margin-bottom: 10px; }
    p { font-size: 14px; color: var(--text-muted); line-height: 1.7; flex: 1; }
    .project-stack { display: flex; flex-wrap: wrap; gap: 8px; }
    .project-stack span {
      padding: 4px 12px; background: var(--bg-alt); border-radius: 4px;
      font-size: 12px; font-weight: 600; color: var(--secondary);
    }
    .project-footer {
      display: flex; align-items: center; justify-content: space-between;
      padding-top: 20px; border-top: 1px solid var(--border);
    }
    a { font-size: 14px; font-weight: 600; color: var(--secondary); }
    .project-badge {
      padding: 4px 12px; border-radius: 100px; font-size: 12px; font-weight: 600;
      &.done { background: #d1fae5; color: #065f46; }
      &.wip { background: #fef3c7; color: #92400e; }
    }
    .github-cta {
      text-align: center; padding: 40px; background: white;
      border: 1px solid var(--border); border-radius: 16px;
    }
    .github-cta p { color: var(--text-muted); margin-bottom: 16px; }
    .github-btn {
      display: inline-flex; align-items: center; gap: 10px;
      padding: 14px 32px; background: var(--primary); color: white;
      border-radius: 8px; font-weight: 600; font-size: 15px;
      transition: all 0.2s;
      &:hover { background: var(--secondary); transform: translateY(-2px); }
    }
  `]
})
export class ProjectsComponent {
  projects = [
    {
      type: 'Développement Web',
      title: 'Sites One Page SEO',
      desc: 'Développement et déploiement de 5 sites "One Page" optimisés SEO, augmentant le trafic organique de 15% en moyenne.',
      stack: ['HTML5', 'CSS3', 'JavaScript'],
      link: 'https://github.com/BabacarJob',
      status: 'done', statusLabel: 'Livré'
    },
    {
      type: 'Fullstack',
      title: 'Plateformes Web sur mesure',
      desc: 'Conception de plateformes front-end & back-end avec architecture modulaire, réduisant le temps de développement de 20%.',
      stack: ['Laravel', 'PostgreSQL', 'Supabase'],
      link: 'https://github.com/BabacarJob',
      status: 'done', statusLabel: 'Livré'
    },
    {
      type: 'API & Backend',
      title: 'Intégration APIs sécurisées',
      desc: 'Intégration d\'APIs sécurisées (Supabase, PostgreSQL) garantissant 100% de disponibilité des données avec design responsive.',
      stack: ['Node.js', 'Supabase', 'TypeScript'],
      link: 'https://github.com/BabacarJob',
      status: 'done', statusLabel: 'Livré'
    },
    {
      type: 'Réseaux',
      title: 'Infrastructure Asterisk',
      desc: 'Implémentation d\'un réseau Asterisk pour 20 utilisateurs, réduisant les interruptions téléphoniques de 30%.',
      stack: ['Asterisk', 'VLAN', 'Linux'],
      link: null,
      status: 'done', statusLabel: 'Déployé'
    }
  ];
}