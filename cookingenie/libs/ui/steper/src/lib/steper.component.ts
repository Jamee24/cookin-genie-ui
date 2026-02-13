import { Component, EventEmitter, HostBinding, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { SteperBaseComponent } from './steper-component-base.component';
import { SteperService } from './steper.service';
import { IStepperOptions, IWizardStep, STEPPER_DEFAULTS } from './steper.model';
import { Subscription } from 'rxjs';
import { SteperDirective } from './steper.directive';

@Component({
  selector: 'cookingenie-steper',
  templateUrl: './steper.component.html',
  styleUrls: ['./steper.component.scss'],
})
export class SteperComponent implements OnInit, OnChanges, OnDestroy{

  @Input() steps: IWizardStep[] = [];
  @Input() stepperOptions: IStepperOptions = STEPPER_DEFAULTS;
  @Input() disabled = false;
  @Input() disabledButton = false;

  @Input() prevActionBtnLabel= 'Back';
  @Input() nextActionBtnLabel = 'Save & Next';
  @Input() finishActionBtnLabel = 'Place Order';
  @Input() cancelActionBtnLabel = 'Cancel';

  @Output() finished: EventEmitter<void> = new EventEmitter();
  @Output() cancelled: EventEmitter<void> = new EventEmitter();

  @ViewChild(SteperDirective, { static: true }) wizardStep!: SteperDirective;

  @HostBinding('class.stepper-positioned-right') stepperRight = false;

  noOfSteps= 0;
  activeStep= 0;
  isLastStep = false;
  isFirstStep = true;
  activeStepInfo: IWizardStep = <IWizardStep>{};
  componentChangesSub: Subscription | undefined;

  // Stepper variables
  stepperClass= '';
  useCustomStepper= false;
  @Input() disableBookChefButton=false;

  constructor(private wizardService:SteperService) {}

  ngOnChanges(changes: SimpleChanges): void {
    const steps = changes['steps'];
    const currSteps = steps?.currentValue || [];
    const prevSteps = steps?.previousValue || []
      if (steps && currSteps.length !== prevSteps.length ) {
        this.wizardInit();
      }
  }

  ngOnInit(): void {
    //this.wizardInit();

    this.wizardService.changeStepStream.subscribe({
      next: action => {
        if (action === 'next') {
          this.goToNextStep();
        } else {
          this.goToPrevStep();
        }
      }
    });
  }

  ngOnDestroy(): void {
    this.componentChangesSub?.unsubscribe();
    this.wizardStep?.viewContaianerRef?.clear();
  }

  onPrev(): void {
    if (this.activeStep === 1) {
      this.cancelled.emit();
    } else {
      this.wizardService.prevClicked();
    }
  }

  goToPrevStep(): void {
    if (this.activeStep > 1) {
      const prevStep = this.steps[(--this.activeStep) - 1];
      this.activeStepInfo = prevStep;
      this.updateWizard();
    }
  }

  onNext(): void {
    window.scroll({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
    this.wizardService.nextClicked();
  }

  goToNextStep(): void {
    if (this.activeStep < this.noOfSteps) {
      const nextStep = this.steps[this.activeStep++];
      this.activeStepInfo = nextStep;
      this.updateWizard();
    }
  }

  finishWizard(): void {
    this.finished.emit();
  }

  cancelWizard(): void {
    this.cancelled.emit();
  }

  handleStepperClick(step: IWizardStep): void {
    if (step.id >= this.activeStep) {
      return;
    }

    const newActiveStep = this.steps[step.id - 1];
    this.activeStep = step.id;
    this.activeStepInfo = newActiveStep;
    this.updateWizard();
  }

  /************************* Private Methods **************************************/

  private wizardInit() {
    if (this.steps?.length) {
      this.wizardService.setSteps(this.steps);
      this.activeStep = 1;
      this.noOfSteps = this.steps.length;
      this.activeStepInfo = this.steps[0];
      this.isFirstStep = true;
      this.isLastStep = this.activeStep === this.noOfSteps;
      this.loadWizardStep();

      if (this.stepperOptions) {
        this.stepperRight = this.stepperOptions?.position === 'right';
        this.stepperClass = this.stepperRight ? 'positioned-right' : '';
        this.useCustomStepper = !!this.stepperOptions?.custom;
      }
    }
  }

  private loadWizardStep(): void {
    const viewContaianerRef = this.wizardStep.viewContaianerRef;

    viewContaianerRef?.clear();
    const componentRef = viewContaianerRef?.createComponent<SteperBaseComponent>(this.activeStepInfo?.component);
    this.stepComponentInit(componentRef?.instance);
  }

  private stepComponentInit(component: SteperBaseComponent): void {
    // Initialize component input properties
    component.stepNo = this.activeStep;
    component.steps = this.steps;

    if (component.isFormNeeded && component.form) {
      component.form.patchValue(this.activeStepInfo.data);
      this.componentChangesSub = component.form?.valueChanges.subscribe({
        next: data => this.handleFormValueChanges(data, component)
      });
    }
  }

  private handleFormValueChanges(data: any, component: SteperBaseComponent): void {
    if (component.steps.length && component.form) {
      const stepConfig = component.getCurrentStepInfo();
      stepConfig.dataValidated = component.form.valid;
      stepConfig.data = data;
      this.steps[this.activeStep-1].data = data;
    }
  }

  private updateWizard(): void {
    this.componentChangesSub?.unsubscribe();
    this.loadWizardStep();
    if (this.activeStep <= 1) {
      this.isFirstStep = true;
      this.isLastStep = false;
    } else if (this.activeStep >= this.noOfSteps) {
      this.isFirstStep = false;
      this.isLastStep = true;
    } else {
      this.isFirstStep = false;
      this.isLastStep = false;
    }
  }
}
