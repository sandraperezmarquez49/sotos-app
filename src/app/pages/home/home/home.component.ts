import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SliderComponent } from "../../../components/slider/slider.component";
import { SolutionsComponent } from '../../../components/solutions/solutions.component';
import { AboutHomeComponent } from "../../../components/about-home/about-home.component";
import { WhyChooseUsComponent } from "../../../components/why-choose-us/why-choose-us.component";
import { BuildComponent } from "../../../components/build/build.component";
import { ClientReviewsComponent } from "../../../components/client-reviews/client-reviews.component";
import { FaqAccordionComponent } from "../../../components/faq-accordion/faq-accordion.component";
import { ClientsComponent } from "../../../components/clients/clients.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    SliderComponent,
    SolutionsComponent,
    AboutHomeComponent,
    WhyChooseUsComponent,
    BuildComponent,
    ClientReviewsComponent,
    FaqAccordionComponent,
    ClientsComponent
],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
