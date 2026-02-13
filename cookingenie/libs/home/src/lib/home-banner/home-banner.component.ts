import { Component } from '@angular/core';

@Component({
  selector: 'cg-home-banner',
  template: `
    <section class="wallImageBlock w-100">
      <img
        src="./assets/images/pages/home/collage.webp"
        alt="Home Banner"
        class="tw-block tw-h-auto tw-w-full"
        height="420"
      />
    </section>
  `,
})
export class HomeBannerComponent {}
