import { Component, NO_ERRORS_SCHEMA, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import Swiper from 'swiper';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

@Component({
  selector: 'app-client-reviews',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './client-reviews.component.html',
  styleUrl: './client-reviews.component.scss',
  schemas: [NO_ERRORS_SCHEMA]
})
export class ClientReviewsComponent implements OnInit {
  constructor(
    private router: Router,
  ){}
  ngOnInit(): void {}
}
