/* eslint-disable @typescript-eslint/no-explicit-any */
import { DOCUMENT } from '@angular/common';
import { environment as env } from '@env/environment';
import { Inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MetaService {

  constructor(
    @Inject(DOCUMENT) private dom: Document,
  ) { }

  createCanonicalURL() {
    const pathName = this.dom.location.pathname;
    const canonicalUrl = env.canonicalUrlPrefix + pathName;
    let element: HTMLLinkElement | null = this.dom.querySelector(`link[rel='canonical']`);
    if (element) {
      element.setAttribute('rel', 'canonical');
      element.setAttribute('href', canonicalUrl);
    } else {
      element = this.dom.createElement('link') as HTMLLinkElement;
      this.dom.head.appendChild(element);
      element.setAttribute('rel', 'canonical');
      element.setAttribute('href', canonicalUrl);
    }
  }

  createCanonicalURLManully(url?: string, hasAlternative?: boolean) {
    const canonicalUrl = env.canonicalUrlPrefix + (url ? url : '');
    let element: HTMLLinkElement | null = this.dom.querySelector(`link[rel='canonical']`);
    let elementAlt: HTMLLinkElement | null = this.dom.querySelector(`link[rel='alternate']`);
    if (element) {
      element.setAttribute('rel', 'canonical');
      element.setAttribute('href', canonicalUrl);
    } else {
      element = this.dom.createElement('link') as HTMLLinkElement;
      this.dom.head.appendChild(element);
      element.setAttribute('rel', 'canonical');
      element.setAttribute('href', canonicalUrl);
    }

    if (hasAlternative) {
      const canonicalMobileUrl = env.canonicalMobileUrlPrefix + (url ? url : '');
      if (elementAlt) {
        elementAlt.setAttribute('rel', 'alternate');
        elementAlt.setAttribute('href', canonicalMobileUrl);
        elementAlt.setAttribute('media', 'only screen and (max-width:640px)');
      } else {
        elementAlt = this.dom.createElement('link') as HTMLLinkElement;
        this.dom.head.appendChild(elementAlt);
        elementAlt.setAttribute('rel', 'alternate');
        elementAlt.setAttribute('href', canonicalMobileUrl);
        elementAlt.setAttribute('media', 'only screen and (max-width:640px)');
      }
    }
  }

  createAlternativeCanonicalURL(): void {
    const pathName = this.dom.location.pathname;
    const canonicalUrl = env.canonicalMobileUrlPrefix + pathName;
    let elementAlt: HTMLLinkElement | null = this.dom.querySelector(`link[rel='alternate']`);
    if (elementAlt) {
      elementAlt.setAttribute('rel', 'alternate');
      elementAlt.setAttribute('href', canonicalUrl);
      elementAlt.setAttribute('media', 'only screen and (max-width:640px)');
    } else {
      elementAlt = this.dom.createElement('link') as HTMLLinkElement;
      this.dom.head.appendChild(elementAlt);
      elementAlt.setAttribute('rel', 'alternate');
      elementAlt.setAttribute('href', canonicalUrl);
      elementAlt.setAttribute('media', 'only screen and (max-width:640px)');
    }
  }

  removeCanonicals(): void {
    let element: HTMLLinkElement | null = this.dom.querySelector(`link[rel='canonical']`);
    let elementAlt: HTMLLinkElement | null = this.dom.querySelector(`link[rel='alternate']`);
    if (element) {
      element.remove()
    }
    if (elementAlt) {
      elementAlt.remove()
    }
  }

}
