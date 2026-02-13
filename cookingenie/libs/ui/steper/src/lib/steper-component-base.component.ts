import { FormGroup } from "@angular/forms";
import { IWizardStep, IWizardControls } from "./steper.model";

/**
 * This interface needs to be implemented by every Wizard Step Component
 */
export abstract class SteperBaseComponent {
  stepNo: number;
  form: FormGroup;
  steps: IWizardStep[];
  isFormNeeded= false;

  constructor(stepNo: number, steps: IWizardStep[] = [], isFormNeeded = false, formControls: IWizardControls = {}) {
    this.stepNo = stepNo;
    this.steps = steps;
    this.isFormNeeded = isFormNeeded;
    this.form = isFormNeeded ? new FormGroup(formControls) : <FormGroup>{};
  }

  getCurrentStepInfo(): IWizardStep {
    return this.steps[this.stepNo - 1];
  }
}
