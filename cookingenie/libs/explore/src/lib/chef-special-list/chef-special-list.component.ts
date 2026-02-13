import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, HostBinding, Input, Output, Renderer2, ViewChild } from '@angular/core';
import { CartHanderService } from '../shared/services/cart-hander.service';
import { ToastrService } from '@cookingenie/toastr';
import { CustomizeSpecialEvent, getFormattedGenieName, ChefSpecial } from '@cookingenie/utility';
import { AddDishEvent } from '@cookingenie/card';
import { Router } from '@angular/router';

@Component({
  selector: 'cg-chef-special-card-list',
  templateUrl: './chef-special-list.component.html',
  styleUrls: ['./chef-special-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChefSpecialListComponent {
  // @Input() set specialsList(list: ChefSpecial[] | null) {
  //   this._specialsList = list || [];
  //   const listSize = this._specialsList.length;
  //   this.maxWidth = 480 * listSize + 24 * (listSize - 1) - 1110;
  // }
  @Input() set specialsList(list: ChefSpecial[] | null) {
    this._specialsList = list || [];
    const listSize = this._specialsList.length;
    this.maxContainerWidth = 480 * listSize + 24 * (listSize - 1);
    this.isHide = !listSize;
  }
  @Input() showChefInfo = false;
  @Input() isLoaded = false;
  @Input() size: 'sm' | 'lg' | 'full' = 'full';

  @Output() customizeSpecial = new EventEmitter<CustomizeSpecialEvent>();

  @ViewChild('cardContainer') cardContainer!: ElementRef<HTMLDivElement>;
  @ViewChild('chefSpecialSetion') chefSpecialSetion!: ElementRef<HTMLDivElement>;
  @ViewChild('chefCard') chefCard!: ElementRef<HTMLDivElement>;

  @HostBinding('class.tw-hidden') isHide = false;

  currentPage = 0;
  pageSize = 2;
  maxWidth = 0;
  maxContainerWidth = 0;
  containerWidth = 0;

  _specialsList: any[] = [];

  constructor(
    private renderer: Renderer2,
    private cartHandlerService: CartHanderService,
    private toast: ToastrService,
    private router: Router
  ) { }

  get getSection() {
    return this.chefSpecialSetion?.nativeElement?.clientWidth;
  }

  get getChefCardElem() {
    return this.chefCard?.nativeElement?.clientWidth;
  }

  addToCart(ev: AddDishEvent, combo: ChefSpecial): void {
    if ((ev.type === 'add' || ev.type === 'update') && ev.selectedPrice) {
      if (this.showChefInfo) {
        this.router.navigate([
          '/explore',
          'genie',
          getFormattedGenieName(combo.genieName),
          combo.genieId,
          'combo',
          combo.comboId,
          ev.selectedPrice.portion,
          ev.selectedPrice.price,
        ]);
      } else {
        this.customizeSpecial.emit({
          type: ev.type,
          comboId: combo.comboId,
          portion: ev.selectedPrice.portion,
          price: ev.selectedPrice.price,
        });
      }
    } else if (ev.type === 'update_portion' && ev.selectedPrice) {
      this.customizeSpecial.emit({
        type: ev.type,
        // comboId: combo.comboId,
        comboId: combo.cartDetailId ? combo.cartDetailId : '',
        portion: ev.selectedPrice.portion,
        price: ev.selectedPrice.price,
      });
    } else if (ev.type === 'update_instruction' && ev.instruction) {
      this.customizeSpecial.emit({
        type: ev.type,
        comboId: combo.comboId,
        instruction: ev.instruction,
      });
    }

    // this.cartHandlerService.addToCart(dish);
  }

  changePage(direction: 'prev' | 'next'): void {
    this.maxWidth = this.maxContainerWidth - this.getSection;
    this.containerWidth = this.getChefCardElem + 24;
    if (direction === 'prev') {
      this.currentPage--;
    } else {
      this.currentPage++;
    }

    const offset = this.containerWidth * this.currentPage > this.maxWidth ? this.maxWidth : this.containerWidth * this.currentPage;

    this.renderer.setStyle(
      this.cardContainer.nativeElement,
      'transform',
      `translateX(-${offset}px)`
    );
  }

  getIsAddedToCart(special: ChefSpecial): boolean {
    if (special.isCartPortion) {
      return special.isCartPortion;
    }
    return special.comboPriceJson.some((op) => op.isCartPortion);
  }

  handleAvalarClick(genieId: string, genieName: string): void {
    this.router.navigate(['/genie', getFormattedGenieName(genieName), genieId]);
  }
}
