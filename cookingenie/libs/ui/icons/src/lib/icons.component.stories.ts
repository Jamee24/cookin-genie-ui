import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { moduleMetadata } from '@storybook/angular';
import { Meta } from '@storybook/angular';
import { IconsComponent } from './icons.component';
import { Icons as icons } from './icons';

export const Icons = () => ({
  template: `<i-icon-story></i-icon-story>`,
});

@Component({
  selector: 'i-icon-story',
  template: `
    <!-- <input type="text" class="tw-h-10 tw-w-40 tw-border tw-border-grey-100 tw-bg-white" /> -->
    <div class="tw-grid tw-grid-cols-[repeat(auto-fill,_200px)] tw-gap-10">
      <div class="tw-text-center" *ngFor="let name of iconNames">
        <span class="tw-block">
          <i-icon [name]="name" [height]="'tw-h-8'" [width]="'tw-w-8'"></i-icon>
          <!-- [height]="'tw-h-10'" [width]="'tw-w-10'" -->
        </span>
        <p class="tw-block">{{ name }}</p>
      </div>
    </div>
  `,
  styles: [
    `
      .gridContainer {
        display: grid;
        grid-template-columns: repeat(auto-fill, 200px);
        gap: 40px;
      }
    `,
  ],
})
class IIconStoryComponent {
  iconNames = [...icons.keys()].sort();
}

export default {
  title: 'Foundation/Icons',
  component: IconsComponent,
  decorators: [
    moduleMetadata({
      declarations: [IIconStoryComponent],
      imports: [CommonModule, IconsComponent],
    }),
  ],
} as Meta;

// write a function that removes all time information from a date string
