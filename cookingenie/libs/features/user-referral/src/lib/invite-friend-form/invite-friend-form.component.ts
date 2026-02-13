import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommunicationType, IReferModel, ReferralService, CG_REGEX } from '@cookingenie/utility';
import { ToastrService } from '../../../../../ui/toastr/src';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'cg-invite-friend-form',
  templateUrl: './invite-friend-form.component.html',
  styleUrls: ['./invite-friend-form.component.scss'],
})
export class InviteFriendFormComponent implements OnInit {

  @Input() currentUserId = '';
  @Input() userReferalCode = "";
  @Input() currentUserEmail = "";
  @Output() emitInviteRequestSent = new EventEmitter();
  public inviteFriendForm!: FormGroup;
  public model = {} as IReferModel;
  private readonly ngUnsubscribe$ = new Subject<void>();

  constructor(
    private readonly fb: FormBuilder,
    private readonly referralService: ReferralService,
    private readonly alertService: ToastrService,
  ) { }

  ngOnInit(): void {
    this.initInviteFriendForm();
    this.inviteFriendForm.get('communication')?.valueChanges
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res) {
          if (this.validateEmail(res)) {
            this.model.deliveryBy = CommunicationType.byEmail;
          } else {
            this.model.deliveryBy = CommunicationType.byText;
          }
        }
      });
  }

  validateEmail(email: string) {
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
  }

  initInviteFriendForm(): void {
    this.inviteFriendForm = this.fb.group({
      name: ['', [Validators.required]],
      communication: ['', Validators.compose([Validators.required, Validators.pattern(CG_REGEX.emailOrPhone)])]
    });
  }

  get control() {
    return this.inviteFriendForm.controls;
  }

  onInviteFormSubmit(): void {
    this.inviteFriendForm.markAllAsTouched();
    if (this.inviteFriendForm.invalid) {
      return;
    } else {
      const formData = this.inviteFriendForm.value;
      //const userEmail = localStorage.getItem('userEmail');
      this.model.name = formData.name;
      this.model.communication = formData.communication;
      this.model.isAnonymous = false;
      this.model.referralCode = this.userReferalCode;
      this.model.userId = this.currentUserId;
      this.model.userEmail = this.currentUserEmail;

      // use this for local only, remove after use as userId is getting set in line no.171
      this.referralService.PostReferralRequest(this.model).subscribe((res: any) => {
        if (res && res.data.success) {
          this.alertService.success(res.data.message);
        } else {
          this.alertService.error(res.data.message);
        }
        this.inviteFriendForm.reset();
        this.inviteFriendForm.markAsUntouched();
        this.emitInviteRequestSent.emit();
      });
    }
  }
}
