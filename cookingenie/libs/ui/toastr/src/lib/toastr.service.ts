import { NavigationStart, Router } from '@angular/router';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject, filter } from 'rxjs';
import { Alert, AlertType, PositiionType } from './toastr.type';


@Injectable({
  providedIn: 'root'
})
export class ToastrService {
  public subject = new Subject<Alert>();
  // public subject = new BehaviorSubject<any>(null);
  public keepAfterRouteChange = false;

  constructor(private router: Router) {
    // clear alert messages on route change unless 'keepAfterRouteChange' flag is true
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        if (this.keepAfterRouteChange) {
          // only keep for a single route change
          this.keepAfterRouteChange = false;
        } else {
          // clear alert messages
          this.clear();
        }
      }
    });
  }

  // enable subscribing to alerts observable
  // onAlert(id?: string): Observable<Alert> {
  //     return this.subject.asObservable().pipe(filter(x => x && x.id === id));
  // }

  // convenience methods
  success(message: string, title?: string, position?: PositiionType, id?: string) {
    this.alert(new Alert({ title, message, type: AlertType.success, id, position: position }), true);
  }

  error(message: string, title?: string, position?: PositiionType, id?: string) {
    this.alert(new Alert({ title, message, type: AlertType.error, id, position: position }), true);
  }

  info(message: string, title?: string, position?: PositiionType, id?: string) {
    this.alert(new Alert({ title, message, type: AlertType.info, id, position: position }), true);
  }

  warning(message: string, title?: string, position?: PositiionType, id?: string) {
    this.alert(new Alert({ title, message, type: AlertType.warning, id, position: position }), true);
  }

  // main alert method
  alert(alert: Alert, keepRouteChange: boolean) {
    this.keepAfterRouteChange = keepRouteChange;
    this.subject.next(alert);
  }

  // clear alerts
  clear(id?: string) {
    this.subject.next(new Alert({ id }));
  }
}
