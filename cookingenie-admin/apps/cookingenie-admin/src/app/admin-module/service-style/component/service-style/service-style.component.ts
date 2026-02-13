import { Component, OnInit } from '@angular/core';
import { ServiceStyleModel } from '../../model/servive-style.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-service-style',
  templateUrl: './service-style.component.html',
  styleUrls: ['./service-style.component.scss'],
})
export class ServiceStyleComponent implements OnInit {
  public totalRecords = 0;
  public insertmodel = {} as ServiceStyleModel;
  constructor(private alertService: ToastrService) {}

  ngOnInit(): void {}
  onSubmit(): void {}
  resetForm(): void {}
}
