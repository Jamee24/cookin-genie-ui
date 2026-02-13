import { HostListener, Injectable } from '@angular/core';
import { DeviceDetectorService } from 'ngx-device-detector';

@Injectable({
  providedIn: 'root'
})
export class ApplicationStateService {

  private isMobileResolution: boolean;

  constructor(
    private deviceService: DeviceDetectorService
  ) {
    if (this.deviceService.isMobile() || window.innerWidth < 768) {
      this.isMobileResolution = true;
    } else {
      this.isMobileResolution = false;
      }
  }

  // @HostListener('window:resize', ['$event'])
  // onResize(event: any): void {
  //   if (event.target.innerWidth < 768) {
  //     this.isMobileResolution = true;
  //   } else {
  //     this.isMobileResolution = false;
  //   }
  // }

  public getIsMobile(): boolean {
    return this.isMobileResolution;
  }

  public getDevieInfo(): any {
    return this.deviceService.getDeviceInfo()
  }

}
