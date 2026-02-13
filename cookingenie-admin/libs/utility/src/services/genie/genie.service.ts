import { Injectable } from '@angular/core';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { Guid } from 'guid-typescript';
import { IGenieAvailabilityModel } from '../../interfaces/genie-model';

@Injectable({
  providedIn: 'root',
})
export class GenieService {

  private genieProfileSubject = new Subject<any>();
  data = this.genieProfileSubject.asObservable();
  public genieHeaderViewBS = new BehaviorSubject<any>(null);
  genieHeaderViewData = this.genieHeaderViewBS.asObservable();

  public updatemanageGenieListSubject = new BehaviorSubject<any>(null);
  updatemanageGenieListData = this.updatemanageGenieListSubject.asObservable();

  public updateAllowButtonStatusSubject = new BehaviorSubject<any>(null);
  updateAllowButtonStatusData =
    this.updateAllowButtonStatusSubject.asObservable();

  public updateApplicationDetailSubject = new BehaviorSubject<any>(null);
  updateApplicationDetailData =
    this.updateApplicationDetailSubject.asObservable();

  public updateCandidateBasicInfoSubject = new BehaviorSubject<any>(null);
  updateCandidateBasicInfoData =
    this.updateCandidateBasicInfoSubject.asObservable();
  private genieBaseUrl = 'g/genie';
  private disbursement = 'disbursement/payee';

  //public searchGenieFilterSubject: BehaviorSubject<any> = new BehaviorSubject<any>([]);
  //public searchGenieFilterData: Observable<any> = this.searchGenieFilterSubject.asObservable();

  constructor(
    private _httpWrapper: HttpWrapperService
  ) { }

  genieProfile(data: any) {
    const url = 'genie/profile';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  setGenieProfileData(data: any) {
    this.genieProfile(data).subscribe((result) => {
      this.genieProfileSubject.next(result.data);
    });
  }

  getIntroVideo(genieId: any): Observable<any> {
    const url = 'genie/' + genieId + '/IntroVideo';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }
  getOtherInformation(genieId: any): Observable<any> {
    const url = 'genie/' + genieId + '/OtherInformation';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }
  getGenieServiceRangeZipCode(genieId: any): Observable<any> {
    const url = 'Dropdown/GenieServiceRangeZipCode/' + genieId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  getGenieCoverageArea(genieId: any): Observable<any> {
    const url = 'genie/' + genieId + '/coverageArea';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  OrderReview(genieId: any): Observable<any> {
    const url = 'customerReview/' + genieId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  getGenieCookedImage(genieId: any): Observable<any> {
    const url = 'customerReview/' + genieId + '/cookedImages';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }


  downloadMedia(data: any): Observable<any> {
    const url = `f/Media/get/file/stream`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    options.responseType = 'arraybuffer';
    return this._httpWrapper.postFromApiGateWay(options);
  }

  List1(data: any): Observable<any> {
    const url = 'genie/genieList';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }
  post(data: any, notification: any): Observable<any> {
    const url = 'genie/save';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = notification;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  GetTaxInformation(genieId: any) {
    const url = `g/genie/GetGenieTaxInformation/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  get(id: any): Observable<any> {
    const url = 'genie/' + id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  backgroundCheck(genieId: any): Observable<any> {
    const url = `genie/${genieId}/background`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.put(options);
  }

  getGenieProfileHeaderView(id: any): Observable<any> {
    const url = 'genie/genieHeaderInfo/' + id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  setGenieProfileHeaderView(genieId: any) {
    this.getGenieProfileHeaderView(genieId).subscribe((result) => {
      this.genieHeaderViewBS.next(result?.data);
    });
  }

  delete(id: any): Observable<any> {
    const url = 'genie/genie/' + id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = false;
    return this._httpWrapper.delete(options);
  }

  profile(data: any): Observable<any> {
    const url = 'genie/profile/genie';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }
  uniqueEmailId(data: any): Observable<any> {
    const url = 'user/uniqueEmailId';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  IsUniquePhone(data: any): Observable<any> {
    const url = 'user/uniquePhone';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  getGenieOtherInformation(genieId: any): Observable<any> {
    const url = 'genie/' + genieId + '/genieOtherInformation';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  // Micro Service API's FUNCTIONs
  insertGenie(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/Genie`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  checkGenieDetail(id: any): Observable<any> {
    const url = `${this.genieBaseUrl}/CheckGenieDetail/${id}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  updateGenieSequenceNo(genieId: any, sequenceNo: any): Observable<any> {
    const url = `${this.genieBaseUrl}/SequenceNo/${sequenceNo}/GenieId/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  GetGenies(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/GenieList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  GenieFilter(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/GenieFilterList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  LastLoginFilter(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/GenieLastLogin`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getcities(): Observable<any> {
    const url = 'u/User/GenieCities';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  servicestyle(): Observable<any> {
    const url = `${this.genieBaseUrl}/servicestyle`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  GetGeniesForNotification(): Observable<any> {
    const url = `${this.genieBaseUrl}/Notification`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  saveGenieOtherInformation(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/otherInformaion`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.putFromApiGateWay(options);
  }
  getGenieIntroVideo(genieId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/GetGenieIntroVideo/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  saveGenieIntroVideo(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/SaveGenieIntroVideo`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  sendCustomNotification(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/customNotification`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  deleteGenieIntroVideo(id: any): Observable<any> {
    const url = `${this.genieBaseUrl}/IntroVideo/${id}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.deleteFromApiGateWay(options);
  }
  CheckPhoneNumberExist(data: any): Observable<any> {
    const url = 'i/Account/UniquePhoneNumber';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  CheckEmailExist(data: any): Observable<any> {
    const url = 'i/Account/UniqueEmail';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  GetGenieDetail(genieId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/Detail/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  coverageAreaCollection(): Observable<any> {
    const url = `${this.genieBaseUrl}/CoverageAreaCollection`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  changeGenieStatus(genieId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/StatusChange/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  changeEvaluationStatus(genieId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/EvaluationStatusChange/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  getDashboardStats(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/DashBoardGenieStats`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getInterviews(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/DashBoardInterview`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  GetGenieCoverImage(genieId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/${genieId}/GenieCoverImage`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  UploadGenieCoverImage(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/UploadGenieCoverImage`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  DeleteGenieCoverImage(id: any): Observable<any> {
    const url = `${this.genieBaseUrl}/${id}/CoverImage`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.deleteFromApiGateWay(options);
  }

  changePasswordForGenieByAdmin(genieId: any): Observable<any> {
    const url = 'i/Account/ChangePasswordByAdmin/' + genieId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  getglobalmaxCategoryValue(): Observable<any> {
    const url = `${this.genieBaseUrl}/globalSetting`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  getManageGenieTabsList(data: any): Observable<any> {
    if (!data.hasOwnProperty('Page')) {
      data.Page = 1;
    }
    const url = `${this.genieBaseUrl}/ManageGenieList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getNotifyCandidate(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/NotifyCandidate`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getInterviewResult(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/Genie-Interview-Results`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getOnboardingResult(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/UpdateOnBoardingStatus`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  allowTobeReviewCandidate(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/AllowTobeReviewCandidate`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  denyTobeReviewCandidate(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/denyTobeReviewCandidate`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  GetManageGenieDetail(genieId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/ManageGenie/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  GetGenieApplicationDetails(genieId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/ApplicationDetails/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  GetCulinaryDetails(genieId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/Culinary/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  updateCulinaryDetails(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/CulinaryUpdate`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  updategenieConfiguration(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/UpdateConfiguration`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  GetCertificationDetails(genieId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/GetServSafe/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  updateServSafeDetails(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/ServSafeUpdate`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  GetGenieTaxInformation(genieId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/GetGenieTaxInformation/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  GetGenieTaxInformationAdmin(genieId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/tax-information/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  GetGenieConfiguration(genieId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/Configuration/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  getGenieBasicDetails(genieId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/ManageGenie/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  updateGenieBasicDetails(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/UpdateGenieProfile`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  GetYearsOfExperience(): Observable<any> {
    const url = `${this.genieBaseUrl}/YearsOfExperience`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  UpdateApplicationDetail(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/UpdateDocument`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.putFromApiGateWay(options);
  }
  getOtherTabDetail(genieId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/manageGenieDetailView/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  MarkInactive(genieId: any, data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/MarkInactive/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  GetMinimumOrderValue(): Observable<any> {
    const url = `${this.genieBaseUrl}/globalminimumordervalue`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  disbursementGlobalSeeting(): Observable<any> {
    const url = `${this.disbursement}/GetGenieCommission/${Guid.EMPTY}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  genieData(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/ReviewedTab`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  TobeReviewedStatus(genieId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/TobeReviewedStatus/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  UpdateGenieStatus(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/UpdateGenieStatus`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getDietaryRestriction(userId: any): Observable<any> {
    const url = 'u/customer/getDietary/' + userId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  CheckVOIPNumber(number: any): Observable<any> {
    const url = 'n/Notification/validatePhone/' + number;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  CheckDishCategoryValidation(genieId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/CategoryValidation/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  getGenieAvailability(data: IGenieAvailabilityModel): Observable<any> {
    const url = 'gp/Avaliablity/availaibleGenie';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  downloadGenieAvailability(data: any): Observable<any> {
    const url = `gp/Avaliablity/genie/export`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    options.responseType = 'arraybuffer';
    return this._httpWrapper.postFromApiGateWay(options);
  }
}
