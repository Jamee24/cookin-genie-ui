import { IconsComponent } from '@cookingenie/icons';
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';


export interface AccordionItem {
  content: string ;
  title: string ;
}
@Component({
  selector: 'cg-accordion',
  standalone: true,
  imports: [CommonModule, IconsComponent],
  templateUrl: './accordion.component.html',
})
export class AccordionComponent {

  isAccordionOpen: boolean[] = [];
  buttonType!:string;
  @Input() itemList!:AccordionItem[];
  @Input() icon = 'plus';
  @Input() multiple!:boolean;
  toggleAccordion(index: number) {
    if(this.multiple === true){
      this.isAccordionOpen[index] = !this.isAccordionOpen[index];
    }
    else{
      for (let i = 0; i < this.itemList.length; i++) {
        if (i === index) {
          this.isAccordionOpen[i] = !this.isAccordionOpen[i];
        } else {
          this.isAccordionOpen[i] = false;
        }
      }
    }
  }
}
