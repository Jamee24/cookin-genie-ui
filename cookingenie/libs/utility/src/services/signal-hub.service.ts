/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import * as signalR from '@microsoft/signalr';
import * as CryptoJS from 'crypto-js';
import { TokenService } from './token.service';
import { environment } from '../environments/environment';
import { EncryptKey } from '../config/constants';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class SignalHubService {
  public encryptKey = EncryptKey;
  public currentUserId: any;
  constructor(
    private tokenService: TokenService,
    private authService: AuthService,
  ) { }

  private refershList$ = new Subject<any>();
  private chatListData$ = new Subject<any>();

  private hubResponse = new Subject<any>();
  signalRConnection: any;

  getResponse(): Observable<any> {
    return this.hubResponse;
  }

  public setRefreshList(data: boolean): void {
    this.refershList$.next(data);
  }
  public getRefreshList(): Observable<boolean> {
    return this.refershList$.asObservable();
  }

  public setChatObjectData(data: any): void {
    this.chatListData$.next(data);
  }
  public getChatObjectData(): Observable<any> {
    return this.chatListData$.asObservable();
  }

  public async setupSignalR() {
    this.signalRConnection = new signalR.HubConnectionBuilder()
      .withUrl(environment.signalRUrl)
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    await this.connectSignalR();
    this.signalRConnection.on("BroadcastMessage", (message: string) => {
      this.hubResponse.next(message);
    });

    this.signalRConnection.onreconnected(() => {
      this.updateConnectionId();
    });
  }

  private updateConnectionId() {
    this.getLoggedInUserDetail();
    const sessionToken = this.tokenService.get();
    const model = {
      signalRConnectionId: this.signalRConnection.connectionId,
      tokenId: sessionToken,
    };
    this.authService.saveSignalRConnectionId(model).subscribe((result: any) => {
      // empty
    });
  }

  private getLoggedInUserDetail(): void {
    if (this.tokenService.exists()) {
      const details = this.tokenService.getLoggedInDetail();
      if (details) {
        const data = JSON.parse(details);
        this.currentUserId = data?.userId;
      }
    }
  }

  private async connectSignalR() {
    // this.getLoggedInUserDetail();
    await this.signalRConnection
      .start()
      .then(() => {
        this.updateConnectionId();
      })
      .catch((err: any) => {
        setTimeout(() => this.connectSignalR(), 5000);
      });
  }

  destroySession() {
    this.signalRConnection.stop();
  }
}
