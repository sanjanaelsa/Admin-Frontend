import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  constructor() {}

   getCurrentLocation() {
    return new Promise((resolve, reject) => {
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition((position) => {
          
          resolve( 
            position.coords.latitude +
            ',' +
            position.coords.longitude);
          console.log(position.coords);
        }, reject);
      } else {
        reject('Geolocation not supported');
      }
    });
  }
}
