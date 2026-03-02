import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="skills">
      <div class="container">
        <div class="section-header">
          <span class="tag">Compétences</span>
          <h2 class="title">Technologies & Outils</h2>
          <p class="subtitle">Stack technique maîtrisée au fil des projets et formations.</p>
        </div>
        <div class="skills-grid">
          <div class="skill-card" *ngFor="let cat of categories">
            <div class="skill-icon">{{ cat.icon }}</div>
            <h3>{{ cat.name }}</h3>
            <div class="skill-tags">
              <span *ngFor="let skill of cat.skills">{{ skill }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .section-header { text-align: center; margin-bottom: 60px; }
    .section-header .subtitle { margin: 0 auto; }
    .skills-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 24px;
    }
    .skill-card {
      background: white; border: 1px solid var(--border);
      border-radius: 16px; padding: 32px 28px;
      transition: all 0.3s var(--ease);
      &:hover {
        border-color: var(--accent);
        box-shadow: 0 0 0 4px rgba(201,168,76,0.08), var(--shadow);
        transform: translateY(-4px);
      }
    }
    .skill-icon { font-size: 32px; margin-bottom: 16px; }
    h3 { font-size: 16px; font-weight: 600; margin-bottom: 20px; color: var(--primary); }
    .skill-tags { display: flex; flex-wrap: wrap; gap: 8px; }
    .skill-tags span {
      padding: 6px 14px; background: var(--bg-alt);
      border: 1px solid var(--border); border-radius: 6px;
      font-size: 13px; font-weight: 500; color: var(--text-muted);
      transition: all 0.2s;
    }
    .skill-card:hover .skill-tags span {
      background: var(--accent-light); border-color: rgba(201,168,76,0.3);
      color: var(--primary);
    }
  `]
})
export class SkillsComponent {
  categories = [
    {
      icon: '🌐', name: 'Frontend',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Angular']
    },
    {
      icon: '⚙️', name: 'Backend',
      skills: ['Node.js', 'PHP', 'Laravel', 'Python', 'REST API']
    },
    {
      icon: '🗄️', name: 'Bases de données',
      skills: ['PostgreSQL', 'MySQL', 'Supabase', 'SQL']
    },
    {
      icon: '🔧', name: 'Outils & DevOps',
      skills: ['Git', 'GitHub', 'Ubuntu', 'XAMPP', 'VS Code']
    },
    {
      icon: '🌐', name: 'Réseaux & Systèmes',
      skills: ['Asterisk', 'VLAN', 'Trunk', 'Maintenance réseau']
    },
    {
      icon: '🎨', name: 'Outils créatifs',
      skills: ['Canva', 'Eclipse', 'JetBrains', 'Responsive Design']
    }
  ];
}