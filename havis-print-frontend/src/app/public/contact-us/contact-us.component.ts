import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="contact-hero">
      <div class="container hero-content">
        <h1>Contact Us</h1>
        <p>Have questions? We're here to help you with your printing needs.</p>
      </div>
    </section>

    <div class="container contact-section">
      <div class="contact-grid">
        <div class="contact-info">
          <h2>Get in Touch</h2>
          <p>Fill out the form and our team will get back to you within 24 hours.</p>
          
          <div class="info-items">
            <div class="info-item">
              <div class="icon-circle"><i class="cil-location-pin"></i></div>
              <div>
                <h4>Our Address</h4>
                <p>123 Print Street, Creative City, PR 54321</p>
              </div>
            </div>
            <div class="info-item">
              <div class="icon-circle"><i class="cil-cursor"></i></div>
              <div>
                <h4>Call Us</h4>
                <p>+1 234 567 890</p>
              </div>
            </div>
            <div class="info-item">
              <div class="icon-circle"><i class="cil-envelope-open"></i></div>
              <div>
                <h4>Email Us</h4>
                <p>info@havisprint.com</p>
              </div>
            </div>
          </div>

          <div class="social-links">
            <h4>Follow Us</h4>
            <div class="social-icons">
               <a href="#"><i class="cil-facebook"></i></a>
               <a href="#"><i class="cil-instagram"></i></a>
               <a href="#"><i class="cil-twitter"></i></a>
            </div>
          </div>
        </div>

        <div class="contact-form-card">
          <form (ngSubmit)="submitForm()" #contactForm="ngForm">
            <div class="form-group">
              <label for="name">Full Name</label>
              <input type="text" id="name" name="name" [(ngModel)]="formData.name" required placeholder="John Doe">
            </div>
            
            <div class="form-group">
              <label for="email">Email Address</label>
              <input type="email" id="email" name="email" [(ngModel)]="formData.email" required placeholder="john@example.com">
            </div>

            <div class="form-group">
              <label for="subject">Subject</label>
              <input type="text" id="subject" name="subject" [(ngModel)]="formData.subject" placeholder="Question about Business Cards">
            </div>

            <div class="form-group">
              <label for="message">Your Message</label>
              <textarea id="message" name="message" [(ngModel)]="formData.message" rows="5" required placeholder="How can we help you?"></textarea>
            </div>

            <button type="submit" [disabled]="!contactForm.form.valid" class="submit-btn">Send Message</button>
          </form>
          
          <div *ngIf="submitted" class="success-message">
             <i class="cil-check"></i>
             <p>Thank you! Your message has been sent successfully.</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .contact-hero {
      background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://placehold.co/1200x600?text=Contact+Us');
      background-size: cover;
      background-position: center;
      color: #fff;
      padding: 6rem 0;
      text-align: center;
      margin-bottom: 4rem;
    }
    .contact-hero h1 { font-size: 3.5rem; font-weight: 800; margin-bottom: 1rem; }
    .contact-hero p { font-size: 1.25rem; opacity: 0.9; }

    .contact-section { max-width: 1200px; margin: 0 auto 6rem; padding: 0 2rem; }
    .contact-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 5rem; align-items: start; }
    
    @media (max-width: 992px) {
      .contact-grid { grid-template-columns: 1fr; gap: 3rem; }
    }

    .contact-info h2 { font-size: 2.5rem; font-weight: 700; color: #333; margin-bottom: 1rem; }
    .contact-info > p { color: #666; font-size: 1.1rem; margin-bottom: 3rem; }

    .info-items { display: flex; flex-direction: column; gap: 2rem; margin-bottom: 3rem; }
    .info-item { display: flex; align-items: flex-start; gap: 1.5rem; }
    .icon-circle {
      width: 50px;
      height: 50px;
      background: rgba(50, 31, 219, 0.1);
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      color: #321fdb;
      font-size: 1.2rem;
      flex-shrink: 0;
    }
    .info-item h4 { margin-bottom: 0.3rem; font-size: 1.1rem; font-weight: 700; }
    .info-item p { color: #777; margin: 0; }

    .social-links h4 { margin-bottom: 1.5rem; font-weight: 700; }
    .social-icons { display: flex; gap: 1rem; }
    .social-icons a {
      width: 40px;
      height: 40px;
      border: 1px solid #ddd;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      color: #777;
      text-decoration: none;
      transition: all 0.3s;
    }
    .social-icons a:hover {
      background: #321fdb;
      color: #fff;
      border-color: #321fdb;
      transform: translateY(-3px);
    }

    .contact-form-card {
      background: #fff;
      padding: 3rem;
      border-radius: 20px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.08);
      position: relative;
    }
    .form-group { margin-bottom: 1.5rem; }
    .form-group label { display: block; margin-bottom: 0.5rem; font-weight: 600; color: #333; }
    .form-group input, .form-group textarea {
      width: 100%;
      padding: 1rem;
      border: 2px solid #f0f0f0;
      border-radius: 10px;
      outline: none;
      transition: border-color 0.3s;
      background: #f9f9f9;
    }
    .form-group input:focus, .form-group textarea:focus { border-color: #321fdb; background: #fff; }
    
    .submit-btn {
      width: 100%;
      padding: 1rem;
      background: #321fdb;
      color: #fff;
      border: none;
      border-radius: 10px;
      font-weight: 700;
      font-size: 1.1rem;
      cursor: pointer;
      transition: all 0.3s;
      margin-top: 1rem;
    }
    .submit-btn:hover:not(:disabled) { background: #2818b0; transform: translateY(-2px); box-shadow: 0 10px 20px rgba(50, 31, 219, 0.2); }
    .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }

    .success-message {
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: #fff;
      border-radius: 20px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      padding: 3rem;
      z-index: 10;
    }
    .success-message i { font-size: 4rem; color: #2eb85c; margin-bottom: 1.5rem; }
    .success-message p { font-size: 1.25rem; font-weight: 600; color: #333; }
    
    .container {
      width: 100%;
      padding-right: var(--bs-gutter-x, .75rem);
      padding-left: var(--bs-gutter-x, .75rem);
      margin-right: auto;
      margin-left: auto;
    }
  `]
})
export class ContactUsComponent {
  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };
  submitted = false;

  submitForm() {
    console.log('Form submitted:', this.formData);
    this.submitted = true;
    // Reset form after 5 seconds if you want
    // setTimeout(() => { this.submitted = false; this.formData = {...}; }, 5000);
  }
}
