import {
  Directive,
  HostBinding,
  Input
} from "@angular/core";
import { ButtonBlock, ButtonRounded, ButtonSize, ButtonType } from "./button.type";

// USE
// <button cgButton>A button</button>
// <button cgButton="secondary">A secondary button</button>

@Directive({
  selector: "[cgButton]",
})
export class ButtonDirective {
  @Input() set kind(type: ButtonType) {
    this.cgButton = type;
  }
  @Input() cgButton: ButtonType | "" = "primary";
  @Input() size: ButtonSize | "" = "lg";
  @Input() rounded: ButtonRounded | "" = "xl";
  @HostBinding('disabled') @Input() disabled = false;
  @HostBinding("class.cg-button") baseClass = true;

  @HostBinding("class.cg--skeleton") @Input() skeleton = false;

  @HostBinding("class.cg-iconButton") @Input() iconButton = false;
  @HostBinding("class.cg-linkButton") @Input() link = false;
  @HostBinding("class.cg--btn--expressive") @Input() isExpressive = false;

  @HostBinding("class.cg-button-sm") get smallSize() {
    return this.size === "sm" && !this.isExpressive;
  }
  @HostBinding("class.cg-button-md") get mediumSize() {
    return this.size === "md" && !this.isExpressive;
  }
  @HostBinding("class.cg-button-lg") get largeSize() {
    return this.size === "lg";
  }
  @HostBinding("class.cg-button-xl") get extraLargeSize() {
    return this.size === "xl";
  }

  @HostBinding("class.cg-button-rounded-sm") get roundedSmall() {
    return this.rounded === "sm";
  }
  @HostBinding("class.cg-button-rounded-md") get roundedMedium() {
    return this.rounded === "md";
  }
  @HostBinding("class.cg-button-rounded-lg") get roundedLarge() {
    return this.rounded === "lg";
  }
  @HostBinding("class.cg-button-rounded-xl") get roundedExtraLarge() {
    return this.rounded === "xl";
  }
  @HostBinding("class.cg-button-rounded-full") get roundedFull() {
    return this.rounded === "full";
  }

  @HostBinding('class.cg-button-block') @Input() block = false;
  @HostBinding("class.cg-button-default") get defaultButton() {
    return this.cgButton === "default" || !this.cgButton;
  }
  @HostBinding("class.cg-button-default-alt") get defaultButtonAlt() {
    return this.cgButton === "default-alt" || !this.cgButton;
  }
  @HostBinding("class.cg-button-primary") get primaryButton() {
    return this.cgButton === "primary" || !this.cgButton;
  }
  @HostBinding("class.cg-button-primary-alt") get primaryAltButton() {
    return this.cgButton === "primary-alt" || !this.cgButton;
  }
  @HostBinding("class.cg-button-success") get successButton() {
    return this.cgButton === "success" || !this.cgButton;
  }
  @HostBinding("class.cg-button-secondary") get secondaryButton() {
    return this.cgButton === "secondary";
  }
  @HostBinding("class.cg-button-secondary-alt") get secondaryAltButton() {
    return this.cgButton === "secondary-alt";
  }
  @HostBinding("class.cg-button-link") get linkButton() {
    return this.cgButton === "link";
  }
  @HostBinding("class.cg-button-link-alt") get linkAltButton() {
    return this.cgButton === "link-alt";
  }
  @HostBinding("class.cg-button-ghost") get ghostButton() {
    return this.cgButton === "ghost";
  }
  @HostBinding("class.cg-button-alert") get alertButton() {
    return this.cgButton === "alert" || this.cgButton === "alert-primary";
  }
  @HostBinding("class.cg-button-alert-secondary") get alertSecondary() {
    return this.cgButton === "alert-secondary";
  }
  @HostBinding("class.cg-button-alert-link") get alertlink() {
    return this.cgButton === "alert-link";
  }
}
