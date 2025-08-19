import { Component, NO_ERRORS_SCHEMA, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import Swiper from 'swiper';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-slider',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.scss',
  schemas: [NO_ERRORS_SCHEMA]
})
export class SliderComponent implements OnInit {

  constructor(
    private router: Router,
  ){}
  ngOnInit(): void {}
}

