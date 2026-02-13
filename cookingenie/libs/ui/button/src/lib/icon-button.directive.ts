import { Directive, HostBinding, Input } from '@angular/core';
import { ButtonSize, ButtonType } from "./button.type";

/**
* ```html
 * <button cgIconButton>A button</button>
 * <button cgIconButton="primary">A secondary button</button>
 * ```
 * **/

@Directive({
  selector: '[cgIconButton]',
})
export class IconButtonDirective {

  @Input() set kind(type: ButtonType) {
    this.cgIconButton = type;
  }
  @Input() cgIconButton: ButtonType | "" = "default";
  @Input() size: ButtonSize | "" = "md";
  @HostBinding('disabled') @Input() disabled = false;

  @HostBinding("class.cg-icon-button") baseClass = true;
  @HostBinding("class.cg--icon--expressive") @Input() isExpressive = false;

  @HostBinding("class.cg-icon-button-default") get defaultButton() {
    return this.cgIconButton === "default" || !this.cgIconButton;
  }
  @HostBinding("class.cg-icon-button-primary") get primaryButton() {
    return this.cgIconButton === "primary" || !this.cgIconButton;
  }

  @HostBinding('class.cg-icon-button-secondary') get secondaryButton() {
    return this.cgIconButton === 'secondary';
  }

  @HostBinding("class.cg-icon-button--sm") get smallSize() {
    return this.size === "sm" && !this.isExpressive;
  }
  @HostBinding("class.cg-icon-button--md") get mediumSize() {
    return this.size === "md" && !this.isExpressive;
  }
  @HostBinding("class.cg-icon-button--lg") get largeSize() {
    return this.size === "lg";
  }
  @HostBinding("class.cg-icon-button--xl") get extraLargeSize() {
    return this.size === "xl";
  }

}
