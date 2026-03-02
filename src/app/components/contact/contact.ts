import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section id="contact">
      <div class="container">
        <div class="contact-layout">
          <div class="contact-left">
            <span class="tag">Contact</span>
            <h2 class="title">Travaillons<br>ensemble</h2>
            <p class="subtitle">
              Disponible pour des missions freelance, des opportunités
              en CDI ou tout projet stimulant. N'hésitez pas à me contacter.
            </p>
            <div class="contact-links">
              <a [href]="'mailto:' + email">{{ email }}
                <div class="cl-icon">📧</div>
                <div>
                  <strong>Email</strong>
                  <span>jobbabacar52&#64;gmail.com</span>
                </div>
              </a>
              <a href="tel:+221764137232" class="contact-link">
                <div class="cl-icon">📱</div>
                <div>
                  <strong>Téléphone</strong>
                  <span>+221 76 413 72 32</span>
                </div>
              </a>
              <a href="https://github.com/BabacarJob" target="_blank" class="contact-link">
                <div class="cl-icon">💻</div>
                <div>
                  <strong>GitHub</strong>
                  <span>BabacarJob</span>
                </div>
              </a>
              <div class="contact-link no-link">
                <div class="cl-icon">📍</div>
                <div>
                  <strong>Localisation</strong>
                  <span>Mermoz, Dakar, Sénégal</span>
                </div>
              </div>
            </div>
          </div>
          <div class="contact-right">
            <form class="contact-form" (ngSubmit)="onSubmit()">
              <div class="form-row">
                <div class="form-group">
                  <label>Prénom & Nom</label>
                  <input type="text" [(ngModel)]="form.name" name="name" placeholder="Jean Dupont" required />
                </div>
                <div class="form-group">
                  <label>Email</label>
                  <input type="email" [(ngModel)]="form.email" name="email" placeholder="jean@example.com" required />
                </div>
              </div>
              <div class="form-group">
                <label>Sujet</label>
                <input type="text" [(ngModel)]="form.subject" name="subject" placeholder="Mission freelance / Recrutement..." />
              </div>
              <div class="form-group">
                <label>Message</label>
                <textarea [(ngModel)]="form.message" name="message" rows="5" placeholder="Décrivez votre projet ou opportunité..." required></textarea>
              </div>
              <button type="submit" class="submit-btn" [class.sent]="sent">
                {{ sent ? '✓ Message envoyé !' : 'Envoyer le message →' }}
              </button>
            </form>
          </div>
        </div>
      </div>
      <footer>
        <div class="container footer-inner">
          <span>© 2024 Papa Babacar Diop</span>
          <span>Développé avec Angular 🇸🇳</span>
          <span>Dakar, Sénégal</span>
        </div>
      </footer>
    </section>
  `,
  styles: [`
    section { background: var(--primary); padding-bottom: 0; }
    .contact-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }
    .tag { color: var(--accent); }
    .title { color: white; }
    .subtitle { color: rgba(255,255,255,0.5); }
    .contact-links { margin-top: 40px; display: flex; flex-direction: column; gap: 16px; }
    .contact-link {
      display: flex; align-items: center; gap: 16px;
      padding: 18px 20px; background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1); border-radius: 12px;
      transition: all 0.2s; color: white;
      &:hover { background: rgba(201,168,76,0.1); border-color: rgba(201,168,76,0.3); }
      &.no-link { cursor: default; }
    }
    .cl-icon { font-size: 20px; width: 44px; height: 44px; border-radius: 10px; background: rgba(255,255,255,0.08); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .contact-link div { display: flex; flex-direction: column; }
    .contact-link strong { font-size: 13px; font-weight: 600; color: rgba(255,255,255,0.5); margin-bottom: 2px; }
    .contact-link span { font-size: 15px; font-weight: 500; color: white; }
    .contact-form {
      background: white; border-radius: 16px; padding: 40px;
      display: flex; flex-direction: column; gap: 20px;
    }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-group { display: flex; flex-direction: column; gap: 8px; }
    label { font-size: 13px; font-weight: 600; color: var(--text-muted); }
    input, textarea {
      padding: 12px 16px; border: 1.5px solid var(--border);
      border-radius: 8px; font-family: var(--font-body); font-size: 15px;
      color: var(--primary); transition: border-color 0.2s; resize: none;
      &:focus { outline: none; border-color: var(--accent); }
      &::placeholder { color: #c0c0c0; }
    }
    .submit-btn {
      padding: 16px; background: var(--primary); color: white;
      border: none; border-radius: 8px; font-size: 16px; font-weight: 600;
      font-family: var(--font-body); cursor: pointer; transition: all 0.2s;
      &:hover { background: var(--secondary); }
      &.sent { background: #059669; }
    }
    footer { margin-top: 80px; border-top: 1px solid rgba(255,255,255,0.08); padding: 28px 0; }
    .footer-inner {
      display: flex; justify-content: space-between; align-items: center;
      font-size: 13px; color: rgba(255,255,255,0.35); flex-wrap: wrap; gap: 12px;
    }
    @media(max-width: 768px) {
      .contact-layout { grid-template-columns: 1fr; gap: 40px; }
      .form-row { grid-template-columns: 1fr; }
    }
  `]
})
export class ContactComponent {
  form = { name: '', email: ['jobbabacar52', '@', 'gmail.com'].join(''), subject: '', message: '' };
  sent = false;

  onSubmit() {
    this.sent = true;
    setTimeout(() => { this.sent = false; }, 3000);
  }
}