import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-about-home',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './about-home.component.html',
  styleUrl: './about-home.component.scss'
})
export class AboutHomeComponent {

}
