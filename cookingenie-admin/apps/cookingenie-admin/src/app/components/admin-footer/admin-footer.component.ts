import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { environment as env } from '@env/environment';
@Component({
  selector: 'app-admin-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-footer.component.html',
  styleUrls: ['./admin-footer.component.scss'],
})
export class FooterComponent implements OnInit {
  currentYear: number;
  public buildVersion: any = null;
  constructor() {
    this.currentYear = new Date().getFullYear();
  }

  ngOnInit() {
    this.buildVersion = env.buildeVersion;
  }
}
