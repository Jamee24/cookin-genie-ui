import { Component } from "@angular/core";

@Component({
  selector: 'cg-expolore-shell',
  template: `
        <div class="tw-container tw-mx-auto tw-pt-8 tw-pb-24">
          <router-outlet></router-outlet>
        </div>
    `,
  styleUrls: ['./shell.component.scss']
})
export class ExploreShellComponent {

}
