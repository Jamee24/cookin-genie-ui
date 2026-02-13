import { inject } from "@angular/core";
import { applySearch, initialSearchState } from "@cookingenie/data-store";
import { deepClone, DEFAULT_DATE_YEAR_MONTH_DAYS, lsSearch, Search, SearchLocation, SessionStorageService } from "@cookingenie/utility";
import { Store } from "@ngrx/store";
import { format } from "date-fns";
declare let google: any;
interface LatLng {
  lat: number;
  lng: number;
}
interface GeocoderResult {
  address_components: { types: string[]; short_name: string }[];
  formatted_address: string;
}
interface OwnerRez {
  rez_date: string
  rez_diff: string
  rez_lat: string
  rez_long: string
}

export class LayoutLogic {
  private readonly sessionStorageService = inject(SessionStorageService);
  private readonly store$ = inject(Store);

  async setOwnerRezData(data: OwnerRez): Promise<void> {
    const address = await this.getZipCode(Number(data['rez_lat']), Number(data['rez_long']));
    let dateModel = deepClone(initialSearchState.searchInfo.date);
    dateModel = {
      preferredDate: format(new Date(data['rez_date']), DEFAULT_DATE_YEAR_MONTH_DAYS) || '',
      deviation: data['rez_diff'] || 0
    }
    const searchInfo: Search = {
      location: address,
      date: dateModel,
      portion: 2
    }
    this.sessionStorageService.saveDataWithoutEncrypt(lsSearch, JSON.stringify(searchInfo));
    this.store$.dispatch(applySearch({ searchInfo, isHomePage: true }));
  }

  async getZipCode(lat: number, long: number): Promise<SearchLocation> {
    if (!google || !google.maps) {
      console.error('Google Maps API is not loaded');
      return { zipCode: '', formattedAddress: '', latitude: 0, longitude: 0 };
    }
    const geocoder = new google.maps.Geocoder();
    const latlng: LatLng = { lat: parseFloat(lat.toString()), lng: parseFloat(long.toString()) };
    return await new Promise((resolve) => {
      geocoder.geocode({ location: latlng }, (results: GeocoderResult[], status: string) => {
        if (status === 'OK' && results[0]) {
          const address = results[0].address_components.find((component) => component.types.includes('postal_code'));
          console.log(address)
          if (address) {
            const addressModel: SearchLocation = {
              zipCode: address.short_name,
              formattedAddress: results[0].formatted_address,
              latitude: latlng.lat,
              longitude: latlng.lng,
            };
            resolve(addressModel);
          } else {
            resolve({ zipCode: '', formattedAddress: '', latitude: 0, longitude: 0 });
          }
        } else {
          console.error('Geocoder failed due to: ' + status);
        }
      })
    });
  }
}
