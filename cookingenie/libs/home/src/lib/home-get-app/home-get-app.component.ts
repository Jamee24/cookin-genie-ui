import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { HomeService } from '../services/home.service';
import { Subject, takeUntil } from 'rxjs';
import { ToastrService } from '@cookingenie/toastr';

@Component({
  selector: 'cg-home-get-app',
  templateUrl: './home-get-app.component.html',
  styleUrls: ['./home-get-app.component.scss'],
})
export class HomeGetAppComponent implements OnInit,OnDestroy{

  public contactForm!: FormGroup;
  public phoneInput=true;
  public disableBtn=false;
  private ngUnsubscribe$ = new Subject();

  constructor(private homeService:HomeService,private alertService: ToastrService){}

  ngOnInit(): void {
    this.contactForm = new FormGroup({
      phoneNumber: new FormControl('', [Validators.pattern('^[0-9]*$'),Validators.minLength(10)]),
      email:new FormControl('',[Validators.email, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')])
    });
  }

  toggleTab(val:boolean):void{
    this.phoneInput=val;
    if(val==true){
      this.contactForm.get('email')?.patchValue('');
    }else{
      this.contactForm.get('phoneNumber')?.patchValue('');
    }
  }

  onSubmit():void{
    this.disableBtn=true;
    this.contactForm.markAllAsTouched();
    if(this.contactForm.invalid){
      this.disableBtn=false;
      return;
    }
    this.homeService.GenerateCustomerAppLink(this.contactForm.value).pipe(takeUntil(this.ngUnsubscribe$))
    .subscribe({
      next:(res: any) => {
      if (res?.data) {
        this.alertService.success('Link sent successfully!');
        this.contactForm.reset();        
      }
      this.disableBtn=false;
    },
  error:err=>{
    this.disableBtn=false;
  }
  });

  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
