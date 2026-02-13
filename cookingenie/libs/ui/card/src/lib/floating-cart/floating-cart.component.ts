import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, HostBinding, HostListener, Input, Output, Renderer2, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AvatarComponent } from '@cookingenie/avatar';
import { ButtonModule } from '@cookingenie/button';

export type CartAction = 'menu' | 'checkout';

export interface CartActionEvent {
  action: CartAction;
  data?: any;
}

@Component({
  selector: 'cg-floating-cart',
  standalone: true,
  imports: [CommonModule, AvatarComponent, ButtonModule],
  templateUrl: './floating-cart.component.html',
  styleUrls: ['./floating-cart.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FloatingCartComponent implements AfterViewInit {
  @Input() title!: string;
  @Input() thumbnailPath!: string;
  @Input() items!: number;
  @Input() value!: number;
  @Input() showViewMenu!: boolean;

  @Output() cartAction = new EventEmitter<CartActionEvent>();

  @ViewChild('floatingCart') floatingCartEl!: ElementRef<HTMLDivElement>;

  private isPristine = true;
  private isDragging = false;
  private offsetX!: number;
  private offsetY!: number;
  private floatingCart!: HTMLDivElement;
  private position = { x: 0, y: 0 };

  constructor(private renderer: Renderer2) {}

  onMouseDown(event: MouseEvent): void {
    this.isDragging = true;
    this.offsetX = event.clientX - this.getOffsetLeft();
    this.offsetY = event.clientY - this.getOffsetTop();
    this.position = { x: this.getOffsetLeft() + 225, y: this.getOffsetTop() };
    this.isPristine = false;
  }

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (this.isDragging) {
      const x = event.clientX - this.offsetX + 225;
      const y = event.clientY - this.offsetY;

      // this.setPosition(x, y);
      this.position = { x, y };
    }
  }

  @HostListener('document:mouseup')
  onMouseUp(): void {
    this.isDragging = false;
  }

  ngAfterViewInit(): void {
    this.floatingCart = this.floatingCartEl.nativeElement;
  }

  get floatingCartStyle(): any {
    if (this.isPristine) {
      return null;
    }
    return {
      left: `${this.position.x}px`,
      top: `${this.position.y}px`,
    };
  }

  // private setPosition(x: number, y: number): void {
  //   this.renderer.setStyle(this.floatingCart, 'left', `${x}px`);
  //   this.renderer.setStyle(this.floatingCart, 'top', `${y}px`);
  // }

  private getOffsetLeft(): number {
    return this.floatingCart.getBoundingClientRect().left;
  }

  private getOffsetTop(): number {
    return this.floatingCart.getBoundingClientRect().top;
  }

  viewMenuClicked(): void {
    this.cartAction.emit({
      action: 'menu',
    });
  }

  checkoutClicked(): void {
    this.cartAction.emit({
      action: 'checkout',
    });
  }
}
