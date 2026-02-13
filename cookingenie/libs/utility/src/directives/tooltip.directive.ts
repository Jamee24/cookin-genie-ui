import { DOCUMENT } from '@angular/common';
import { Directive, Input, ElementRef, HostListener, Renderer2, Inject } from '@angular/core';
import { Router } from '@angular/router';

export type ToolTipPosition = 'top' | 'bottom' | 'left' | 'right';
// [cgTooltip]="'Tooltip Title'" [placement]="'left'" [delay]="500"

@Directive({
  selector: '[cgTooltip]',
  standalone: true
})
export class TooltipDirective {
  @Input('cgTooltip') tooltipTitle = '';
  @Input() placement: ToolTipPosition | '' = 'top';
  @Input() delay = 500;
  @Input() tooltipDisabled = false;
  tooltip: HTMLElement | undefined | null;
  offset = 10;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    private router: Router,
    @Inject(DOCUMENT) private document: Document
  ) {
    router.events.subscribe((val) => {
      if (this.tooltip) { this.hide(); }
    });
  }

  @HostListener('mouseenter') onMouseEnter() {
    if (!this.tooltip && !this.tooltipDisabled) { this.show(); }
  }

  @HostListener('mouseleave') onMouseLeave() {
    if (this.tooltip) { this.hide(); }
  }

  show() {
    this.create();
    this.setPosition();
    this.renderer.addClass(this.tooltip, 'cgTooltip-show');
  }

  hide() {
    this.renderer.removeClass(this.tooltip, 'cgTooltip-show');
    setTimeout(() => {
      this.renderer.removeChild(this.document.body, this.tooltip);
      this.tooltip = null;
    }, this.delay);
  }

  create() {
    this.tooltip = this.renderer.createElement('span');

    this.renderer.appendChild(
      this.tooltip,
      this.renderer.createText(this.tooltipTitle) // textNode
    );

    this.renderer.appendChild(this.document.body, this.tooltip);
    // this.renderer.appendChild(this.el.nativeElement, this.tooltip);

    this.renderer.addClass(this.tooltip, 'cgTooltip');
    this.renderer.addClass(this.tooltip, `cgTooltip-${this.placement}`);

    // delay 설정
    this.renderer.setStyle(this.tooltip, '-webkit-transition', `opacity ${this.delay}ms`);
    this.renderer.setStyle(this.tooltip, '-moz-transition', `opacity ${this.delay}ms`);
    this.renderer.setStyle(this.tooltip, '-o-transition', `opacity ${this.delay}ms`);
    this.renderer.setStyle(this.tooltip, 'transition', `opacity ${this.delay}ms`);
  }

  setPosition() {
    const hostPos = this.el.nativeElement.getBoundingClientRect();
    const tooltipPos = this.tooltip?.getBoundingClientRect();

    const scrollPos = window.scrollY || this.document.documentElement.scrollTop || this.document.body.scrollTop || 0;

    let top, left;

    if (this.placement === 'top' && tooltipPos) {
      top = hostPos.top - tooltipPos.height - this.offset;
      left = hostPos.left + (hostPos.width - tooltipPos.width) / 2;
    }

    if (this.placement === 'bottom' && tooltipPos) {
      top = hostPos.bottom + this.offset;
      left = hostPos.left + (hostPos.width - tooltipPos.width) / 2;
    }

    if (this.placement === 'left' && tooltipPos) {
      top = hostPos.top + (hostPos.height - tooltipPos.height) / 2;
      left = hostPos.left - tooltipPos.width - this.offset;
    }

    if (this.placement === 'right' && tooltipPos) {
      top = hostPos.top + (hostPos.height - tooltipPos.height) / 2;
      left = hostPos.right + this.offset;
    }

    this.renderer.setStyle(this.tooltip, 'top', `${top + scrollPos}px`);
    this.renderer.setStyle(this.tooltip, 'left', `${left}px`);
  }
}
