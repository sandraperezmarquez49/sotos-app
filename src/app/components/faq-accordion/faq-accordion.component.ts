import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-faq-accordion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './faq-accordion.component.html',
  styleUrl: './faq-accordion.component.scss'
})
export class FaqAccordionComponent {
  faqs = [
    {
      question: 'How long does it take to complete a project?',
      answer: 'It depends on what is developed in your project, the construction site, size and other variables.',
      open: false
    },
    {
      question: 'Do you offer warranties on your work?',
      answer: 'Yes, all our work comes with a warranty to ensure you are completely satisfied with the results.',
      open: true
    },
    {
      question: 'Can I see examples of previous projects?',
      answer: 'It depends on what is developed in your project, the construction site, size and other variables.',
      open: false
    },
    {
      question: 'How can I get a quote?',
      answer: 'It depends on what is developed in your project, the construction site, size and other variables.',
      open: false
    }
  ];

  toggleAccordion(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }
}