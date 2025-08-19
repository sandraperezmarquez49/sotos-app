import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule,RouterModule,ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  contactForm: FormGroup;
  isSubmitted = false;
  isLoading = false; // Para manejar el estado de carga
  successMessage = '';

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required],
      acceptTerms: [false, Validators.requiredTrue],
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.isLoading = true; // Muestra el estado de carga

      const formValues = this.contactForm.value;
      const url = 'https://docs.google.com/forms/u/0/d/e/1FAIpQLSfhPWsqaZoZZ4MwsDsdeqGtWXC1oLbWvV5Vj5cgVeryaDFzlA/formResponse';

      const formData = new FormData();
      formData.append('entry.637761129', formValues.firstName);
      formData.append('entry.887345907', formValues.lastName);
      formData.append('entry.615706912', formValues.email);
      formData.append('entry.429387205', formValues.message);

      fetch(url, {
        method: 'POST',
        body: formData,
        mode: 'no-cors'
      })
      .then(() => {
        this.isLoading = false;
        this.successMessage = 'Form submitted successfully!';
        this.contactForm.reset(); // Limpia el formulario
        this.isSubmitted = true;
        setTimeout(() => {
          this.successMessage = ''; // Oculta el mensaje después de un tiempo
          this.isSubmitted = false;
        }, 3000); // El mensaje se oculta después de 3 segundos
      })
      .catch(error => {
        this.isLoading = false;
        console.error('Error al enviar el formulario:', error);
      });
    } else {
      console.log('El formulario no es válido');
    }
  }
}
