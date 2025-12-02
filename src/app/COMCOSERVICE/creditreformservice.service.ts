import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class CreditreformserviceService {
  private apiUrl = 'https://xml.firmenwissen.de/fiwi-wl-ssu.xml?taxId=';
  private username = 'XML-COMCOEPP'; // Replace with your actual username
  private password = 'YDz8i8PctyEAdbzICWV8'; // Replace with your actual password
  private apiKey = 'eyJlbmMiOiJBMTI4R0NNIiwiYWxnIjoiZGlyIn0..EcBun0W2Kk6PgDgk.yBpqFFGSretN1jDP6O7LuUOaa7Rl-xi8D0cO.HNK_90kUS_5qax0wdEgk-w';     // Replace with your actual API key

  constructor(private http: HttpClient) {}

  getXmlData(vatNumber: string): Observable<Document> {
    const credentials = btoa(`${this.username}:${this.password}`);
    const fullUrl = this.apiUrl + vatNumber;
    console.log('Requesting URL:', fullUrl);
    
    const headers = new HttpHeaders({
      'Authorization': `Basic ${credentials}`,
      'API-KEY': this.apiKey,
      'Accept': 'application/xml'
    });

    return new Observable<Document>((observer) => {
      this.http.get(fullUrl, { headers, responseType: 'text' as const }).subscribe({
        next: (response: string) => {
          const parser = new DOMParser();
          const xmlDoc = parser.parseFromString(response, 'application/xml');
          observer.next(xmlDoc);
          observer.complete();
        },
        error: (error) => {
          console.error('Error fetching XML data:', error);
          observer.error(error);
        }
      });
    });
  }
}