import { Injectable } from '@angular/core';

function _window(): any {
  return window;
}

@Injectable()
export class WindowRef {
  static softwareVersion: string;
  static identity: any = null;
  static licenceModel: any = null;
  get nativeWindow(): any {
    return _window();
  }
}
