import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'cg-home-testimonials',
  templateUrl: './home-testimonials.component.html',
  styleUrls: ['./home-testimonials.component.scss'],
})
export class HomeTestimonialsComponent {
  public testimonialsCollection = [
    {
      "name": "Galina",
      "imagePath": "./assets/images/testimonials/janae_bryson.jpg",
      "content": "Well done and quite innovative, CookinGenie! The food and service were both outstanding! Highly recommended."
    },
    {
      "name": "Huma",
      "imagePath": "./assets/images/testimonials/elizabeth_ramsey.jpg",
      "content": "CookinGenie is a novel concept which fits aptly with the needs of modern living while preserving the traditional experience of eating."
    },
    {
      "name": "Warfield",
      "imagePath": "./assets/images/testimonials/mark_myers.jpg",
      "content": "This was one of the coolest experiences! Our chef was very nice and personable. Such a fun experience!"
    },
    {
      "name": "Malinda",
      "imagePath": "./assets/images/testimonials/malinda_oakes.jpg",
      "content": "This is my new favorite way to eat out in my own home. CookinGenie is a wonderful service and I recommend them highly!"
    }
  ]
}
