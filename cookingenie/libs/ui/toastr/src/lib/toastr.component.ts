import { IconsComponent } from '@cookingenie/icons';
import { Component, Input, OnDestroy, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastrService } from './toastr.service';
import { Alert, AlertType, PositiionType } from './toastr.type';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';
import { ToastAnimation } from './toastr.animation';

@Component({
  selector: 'cg-toastr',
  standalone: true,
  imports: [CommonModule, IconsComponent],
  templateUrl: './toastr.component.html',
  styleUrls: ['./toastr.component.scss'],
  animations: [ToastAnimation],
})
export class ToastrComponent implements OnInit, OnDestroy {
  @Input() id = '';
  @Input() isGlobal = false;
  @Input() delay = 3000;
  @Input() queueAlerts = false;
  @Input() keepOnRouteChange = false;
  @Input() maxItems = 1;
  @Input() position: PositiionType = PositiionType.TopCenter;
  @Input() icon = '';
  // @Input() contentTemplate: TemplateRef<any>;
  // @Input() iconTemplate: TemplateRef<any>;
  private queue: Array<Alert> = [];
  private timeOutTimer: Array<any> = [];
  alerts: Alert[] = [];
  subscription!: Subscription;

  constructor(
    // public contentTemplate: TemplateRef<any>,
    // public iconTemplate: TemplateRef<any>,
    private alertService: ToastrService,
    private router: Router
  ) { }

  private static generateGuid() {
    return Math.random().toString(36).substring(2, 15) +
      Math.random().toString(36).substring(2, 15);
  }

  ngOnInit() {
    if (this.isGlobal) {
      this.alertService.subject.subscribe(alert => {
        alert.isVisible = false;
        if (!alert.message && !alert.title) {
          // clear alerts when an empty alert is received
          this.clear();
          return;
        }
        this.showAlert(alert);
      })
      // this.alertService.onAlert(this.id).subscribe(alert => {
      //     alert.isVisible = false;
      //     if (!alert.message && !alert.title) {
      //       // clear alerts when an empty alert is received
      //       this.clear();
      //       return;
      //     }
      //     this.showAlert(alert);
      //   });
    }
  }

  onAlertRemoved(id: string) {
    if (this.queue && this.queue.length && this.maxItems > this.alerts.length) {
      const alert = this.queue.pop();
      alert!.isVisible = true;
      if (this.isTopPosition) {
        this.alerts.unshift(alert!);
      } else {
        this.alerts.push(alert!);
      }
      if (this.delay > 0) {
        this.timeOutTimer.push(setTimeout(() => {
          this.removeAlert(alert!);
        }, this.delay));
      }
    }
  }

  // if maxitems is reached the alert is queued until count of alerts decreased under maxItems
  public queueAlert(alert: Alert): string {
    if (!alert) {
      return '';
    }
    alert.id = alert.id != null ? alert.id : ToastrComponent.generateGuid();
    const delay = alert.delay != null ? alert.delay : this.delay;
    if (!this.maxItems || this.alerts.length < this.maxItems) {
      alert.isVisible = true;
      if (this.isTopPosition) {
        this.alerts.unshift(alert);
      } else {
        this.alerts.push(alert);
      }
      if (delay > 0) {
        this.timeOutTimer.push(setTimeout(() => {
          this.removeAlert(alert);
        }, delay));
      }
    }
    else if (this.queueAlerts) {
      this.queue.push(alert);
    } else {
      this.removeAlert(this.alerts[0]);
      if (this.isTopPosition) {
        this.alerts.unshift(alert);
      } else {
        this.alerts.push(alert);
      }
      this.timeOutTimer.push(setTimeout(() => { alert.isVisible = true; }, 350));
      if (delay > 0) {
        this.timeOutTimer.push(setTimeout(() => {
          this.removeAlert(alert);
        }, delay));
      }
    }
    return alert.id;
  }

  // shows the alert imediately
  public showAlert(alert: Alert): string {
    if (!alert) {
      return '';
    }
    this.position = alert.position;
    this.queueAlert(alert);
    return alert.id;
  }

  public show(message: string, title: string, type: AlertType, delay = null, id = null): string {
    const alert = new Alert();
    alert.id = id || '';
    alert.message = message;
    alert.title = title;
    alert.type = type != null ? type : AlertType.info;
    alert.delay = delay;
    return this.showAlert(alert);
  }

  public error(message: string, title: string, delay = null, id = null): string {
    return this.show(message, title, AlertType.error, delay, id);
  }

  public success(message: string, title: string, delay = null, id = null): string {
    return this.show(message, title, AlertType.success, delay, id);
  }

  public info(message: string, title: string, delay = null, id = null): string {
    return this.show(message, title, AlertType.info, delay, id);
  }

  public warning(message: string, title: string, delay = null, id = null): string {
    return this.show(message, title, AlertType.warning, delay, id);
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }

  public removeAlert(alert: Alert) {
    if (!alert) {
      return
    }
    const anyRemoved = this.alerts.find(x => x !== alert) || this.queue.find(x => x !== alert);
    this.alerts = this.alerts.filter(x => x !== alert);
    this.queue = this.queue.filter(x => x !== alert);
    if (anyRemoved) {
      this.onAlertRemoved(alert.id);
    }
  }

  public remove(...ids: any[]) {
    if (!ids || !ids.length) {
      return
    }
    ids.forEach(id => {
      const anyRemoved = this.alerts.find(x => x.id !== id) || this.queue.find(x => x.id !== id);
      this.alerts = this.alerts.filter(x => x.id !== id);
      this.queue = this.queue.filter(x => x.id !== id);
      if (anyRemoved) {
        this.onAlertRemoved(id);
      }
    });
  }

  public removeNotIn(...ids: Array<any>) {
    if (!ids || !ids.length) {
      return
    }
    const idsToRemove = this.alerts.filter(x => ids.indexOf(x.id) < 0).map(x => x.id);
    this.remove(idsToRemove);
  }

  clear() {
    this.alerts = [];
    this.queue = [];
    if (this.timeOutTimer) {
      this.timeOutTimer.forEach(t => {
        clearTimeout(t);
      });
      this.timeOutTimer = [];
    }
  }

  cssClass(alert: Alert) {
    if (!alert) {
      return;
    }
    // return css class based on alert type
    switch (alert.type) {
      case AlertType.success:
        return 'cgToastr cgToastr-success';
      case AlertType.error:
        return 'cgToastr cgToastr-error';
      case AlertType.info:
        return 'cgToastr cgToastr-info';
      case AlertType.warning:
        return 'cgToastr cgToastr-warning';
    }
  }

  iconClass(type: AlertType) {
    if (type == null) {
      return;
    }
    switch (type) {
      case AlertType.success:
        return 'success-icon';
      case AlertType.error:
        return 'error-icon';
      case AlertType.info:
        return 'info-icon';
      case AlertType.warning:
        return 'warning-icon';
    }
  }

  public get windowPosition() {
    switch (this.position) {
      case PositiionType.TopLeft:
      case PositiionType.TopRight:
      case PositiionType.TopCenter:
        return 'top';
      default:
        return 'bottom';
    }
  }

  public get isTopPosition() {
    switch (this.position) {
      case PositiionType.TopLeft:
      case PositiionType.TopRight:
      case PositiionType.TopCenter:
        return true;
      default:
        return false;
    }
  }

  public get positionClass() {
    // return css class based on alert type
    switch (this.position) {
      case PositiionType.TopLeft:
        return 'cgToastr-top-left';
      case PositiionType.TopRight:
        return 'cgToastr-top-right';
      case PositiionType.BottomCenter:
        return 'cgToastr-bottom-center';
      case PositiionType.BottomLeft:
        return 'cgToastr-bottom-left';
      case PositiionType.BottomRight:
        return 'cgToastr-bottom-right';
      case PositiionType.Middle:
        return 'cgToastr-middle-center';
      default:
        return 'cgToastr-top-center';
    }
  }
}
