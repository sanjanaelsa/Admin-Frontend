import { Injectable } from '@angular/core';
import austriaFreightRatesData from './assets/austria/freight_rates.json';
import austriaTollRatesData from './assets/austria/toll_rates.json';
import germanyFreightRatesData from './assets/germany/freight_rates.json';
import germanyTollRatesData from './assets/germany/toll_rates.json';
import { SharedService } from '../../shared.service';

export interface FreightRate {
  country: string;
  postalCode: string;
  weight: number;
  rate: number;
}

interface FreightRatesData {
  [countryCode: string]: {
    zones: Array<{
      postal_codes: string[];
      pricing: { [key: string]: number | undefined };
    }>;
  };
}

@Injectable({
  providedIn: 'root'
})
export class FreightService {
  private austriaFreightData: FreightRatesData = austriaFreightRatesData;
  private austriaTollData = austriaTollRatesData as any;
  private germanyFreightData: FreightRatesData = germanyFreightRatesData;
  private germanyTollData = germanyTollRatesData as any;

  constructor(private sharedservice: SharedService) { }

  calculateShippingCost(origin: 'AT' | 'DE', countryCode: string, postalCode: string, weight: number, length: number): number {
 
    const parcelShippingCost = this.getParcelShippingCost(weight, length);
    if (parcelShippingCost) {
      return parcelShippingCost;
    }

    // Use the selected origin to determine which calculation method to use
    if (origin === 'AT') {
      return this.calculateAustriaShippingCost(countryCode, postalCode, weight, length);
    }
    // origin === 'DE'
    return this.calculateGermanyShippingCost(countryCode, postalCode, weight, length);
  }

  /**
   * Calculate shipping cost for Austria (original implementation)
   */
  private calculateAustriaShippingCost(countryCode: string, postalCode: string, weight: number, length: number): number {
    const lengthSurchargePercentage =
      (length > 2400 && length < 3100)
        ? 0.385
        : (length >= 3100)
          ? 0.58
          : 0;
    const packagingStartingCost =
      (length > 2400 && length < 3100)
        ? 57
        : (length >= 3100)
          ? 66
          : 30;


    const freightRate = (this.calculateAustriaFreightRate(countryCode, postalCode, weight))?.rate ?? 0;

    const threePercentSurcharge = parseFloat((freightRate * 0.03).toFixed(2));
    const perOneHundredKgSurcharge = parseFloat((weight * 0.025).toFixed(2));
    const mobiltyPackageSurcharge = parseFloat((freightRate * 0.055).toFixed(2));
    const lengthSurcharge = parseFloat((freightRate * lengthSurchargePercentage).toFixed(2));
    const fuelSurcharge = parseFloat((freightRate * 0.2).toFixed(2));
    const tollRate = (countryCode === "AT" || countryCode === "DE") ? (this.getAustriaTollPrice(postalCode.toString(), weight) ?? 0) : 5;

    const insuranceSurcharge = 5;
    const safetySurcharge = 5;

    const sumSurcharge = parseFloat((freightRate + threePercentSurcharge + perOneHundredKgSurcharge + mobiltyPackageSurcharge + lengthSurcharge + fuelSurcharge + tollRate + insuranceSurcharge + safetySurcharge).toFixed(2));

    const markup = parseFloat((sumSurcharge * 0.27).toFixed(2));

    const packagesCount = Math.ceil(weight / 1000);
    const packagingCost = packagingStartingCost + ((packagesCount - 1) * 15);

    const totalSurcharge = Math.round(sumSurcharge + markup + packagingCost);

    const totalSurchargeWithMargins = Math.round(totalSurcharge + (totalSurcharge * (this.sharedservice.user.customMargin ?? 0)) + (totalSurcharge * (this.sharedservice.user.generalMargin ?? 0)));

    console.table({
      "freightRate": freightRate,
      "threePercentSurcharge": threePercentSurcharge,
      "perOneHundredKgSurcharge": perOneHundredKgSurcharge,
      "mobiltyPackageSurcharge": mobiltyPackageSurcharge,
      "lengthSurcharge": lengthSurcharge,
      "fuelSurcharge": fuelSurcharge,
      "tollRate": tollRate,
      "insuranceSurcharge": insuranceSurcharge,
      "safetySurcharge": safetySurcharge,
      "sumSurcharge": sumSurcharge,
      "markup": markup,
      "packagingCost": packagingCost,
      "totalSurcharge": totalSurcharge,
      "totalSurchargeWithMargins": totalSurchargeWithMargins
    });

    return totalSurchargeWithMargins;
  }

  /**
   * Calculate shipping cost for Germany
   */
  private calculateGermanyShippingCost(countryCode: string, postalCode: string, weight: number, length: number): number {
    const lengthSurchargePercentage =
      (length > 2400 && length < 3100)
        ? 0.385
        : (length >= 3100)
          ? 0.58
          : 0;
    const packagingStartingCost =
      (length > 2400 && length < 3100)
        ? 57
        : (length >= 3100)
          ? 66
          : 30;

    const freightRate = (this.calculateGermanyFreightRate(countryCode, postalCode, weight))?.rate ?? 0;

    const threePercentSurcharge = parseFloat((freightRate * 0.03).toFixed(2));
    const perOneHundredKgSurcharge = parseFloat((weight * 0.025).toFixed(2));
    const mobiltyPackageSurcharge = parseFloat((freightRate * 0.055).toFixed(2));
    const lengthSurcharge = parseFloat((freightRate * lengthSurchargePercentage).toFixed(2));
    const fuelSurcharge = parseFloat((freightRate * 0.2).toFixed(2));
    const tollRate = this.getGermanyTollPrice(weight) ?? 0;

    const insuranceSurcharge = 5;
    const safetySurcharge = 5;

    const sumSurcharge = parseFloat((freightRate + threePercentSurcharge + perOneHundredKgSurcharge + mobiltyPackageSurcharge + lengthSurcharge + fuelSurcharge + tollRate + insuranceSurcharge + safetySurcharge).toFixed(2));

    const markup = parseFloat((sumSurcharge * 0.27).toFixed(2));

    const packagesCount = Math.ceil(weight / 1000);
    const packagingCost = packagingStartingCost + ((packagesCount - 1) * 15);

    const totalSurcharge = Math.round(sumSurcharge + markup + packagingCost);

    const totalSurchargeWithMargins = Math.round(totalSurcharge + (totalSurcharge * (this.sharedservice.user.customMargin ?? 0)) + (totalSurcharge * (this.sharedservice.user.generalMargin ?? 0)));

    console.table({
      "freightRate": freightRate,
      "threePercentSurcharge": threePercentSurcharge,
      "perOneHundredKgSurcharge": perOneHundredKgSurcharge,
      "mobiltyPackageSurcharge": mobiltyPackageSurcharge,
      "lengthSurcharge": lengthSurcharge,
      "fuelSurcharge": fuelSurcharge,
      "tollRate": tollRate,
      "insuranceSurcharge": insuranceSurcharge,
      "safetySurcharge": safetySurcharge,
      "sumSurcharge": sumSurcharge,
      "markup": markup,
      "packagingCost": packagingCost,
      "totalSurcharge": totalSurcharge,
      "totalSurchargeWithMargins": totalSurchargeWithMargins
    });

    return totalSurchargeWithMargins;
  }

  /**
   * Calculate freight rate for Germany
   */
  private calculateGermanyFreightRate(countryCode: string, postalCode: string, weight: number): FreightRate | null {
    const countryData = this.germanyFreightData[countryCode];
    if (!countryData) {
      console.error(`Country code ${countryCode} not found in Germany freight data`);
      return null;
    }

    // Find the correct zone for the postal code
    const zone = this.findZoneForPostalCode(countryData.zones, postalCode);
    if (!zone) {
      console.error(`Postal code ${postalCode} not found in any zone for country ${countryCode}`);
      return null;
    }

    // Find the correct weight category
    const weightCategory = this.findGermanyWeightCategory(zone.pricing, weight);
    if (!weightCategory) {
      console.error(`Weight ${weight}kg exceeds maximum weight for country ${countryCode}`);
      return null;
    }

    const zoneIndex = this.getZoneIndex(countryData.zones, zone);

    const rate = zone.pricing[weightCategory];
    if (rate === undefined) {
      console.error(`No pricing found for weight category ${weightCategory} in zone ${zoneIndex}`);
      return null;
    }

    return {
      country: countryCode,
      postalCode: postalCode,
      weight: weight,
      rate: rate,
    };
  }

  /**
   * Calculate freight rate for a given country, postal code, and weight
   */
  private calculateAustriaFreightRate(countryCode: string, postalCode: string, weight: number): FreightRate | null {
    const countryData = this.austriaFreightData[countryCode];
    if (!countryData) {
      console.error(`Country code ${countryCode} not found in freight data`);
      return null;
    }

    // Find the correct zone for the postal code
    const zone = this.findZoneForPostalCode(countryData.zones, postalCode);
    if (!zone) {
      console.error(`Postal code ${postalCode} not found in any zone for country ${countryCode}`);
      return null;
    }

    // Find the correct weight category
    const weightCategory = this.findWeightCategory(zone.pricing, weight);
    if (!weightCategory) {
      console.error(`Weight ${weight}kg exceeds maximum weight for country ${countryCode}`);
      return null;
    }

    const zoneIndex = this.getZoneIndex(countryData.zones, zone);

    const rate = zone.pricing[weightCategory];
    if (rate === undefined) {
      console.error(`No pricing found for weight category ${weightCategory} in zone ${zoneIndex}`);
      return null;
    }

    return {
      country: countryCode,
      postalCode: postalCode,
      weight: weight,
      rate: rate,
    };
  }


  /**
   * Find the zone that matches the postal code
   */
  private findZoneForPostalCode(zones: any[], postalCode: string): any {
    for (const zone of zones) {
      if (this.isPostalCodeInZone(zone.postal_codes, postalCode)) {
        return zone;
      }
    }
    return null;
  }

  /**
   * Check if postal code matches any of the ranges in the zone
   */
  private isPostalCodeInZone(postalCodeRanges: string[], postalCode: string): boolean {
    const postalCodeNum = (postalCode);
    for (const range of postalCodeRanges) {
      if (this.isPostalCodeInRange(range, postalCodeNum)) {
        return true;
      }
    }
    return false;
  }

  /**
   * Check if postal code number is within a specific range
   */
  private isPostalCodeInRange(range: string, postalCodeNum: string): boolean {
    // Handle different range formats
    if (range.includes(',')) {
      // Multiple ranges like "80-85,93-94"
      const ranges = range.split(',');
      return ranges.some(r => this.isPostalCodeInRange(r.trim(), postalCodeNum));
    }

    if (range.includes('-')) {
      // Range like "80-85"
      const [start, end] = range.split('-').map(n => n);
      const prefix = postalCodeNum.slice(0, start.length);
      return prefix >= start && prefix <= end;
    } else {
      // Single number like "66"
      return postalCodeNum === range || postalCodeNum.startsWith(range);
    }
  }

  /**
   * Find the appropriate weight category for the given weight
   */
  private findWeightCategory(pricing: { [key: string]: number | undefined }, weight: number): string | null {
    const weightCategories = Object.keys(pricing).sort((a, b) => {
      const weightA = this.extractWeightFromCategory(a);
      const weightB = this.extractWeightFromCategory(b);
      return weightA - weightB;
    });

    // Find the first category where weight is less than or equal to the category weight
    for (const category of weightCategories) {
      const categoryWeight = this.extractWeightFromCategory(category);
      if (weight <= categoryWeight) {
        return category;
      }
    }

    // If weight exceeds all categories, return the highest category
    return weightCategories[weightCategories.length - 1];
  }

  /**
   * Extract weight number from category string like "bis_300_kg"
   */
  private extractWeightFromCategory(category: string): number {
    const match = category.match(/bis_(\d+)_kg/);
    return match ? parseInt(match[1]) : 0;
  }

  /**
   * Find the appropriate weight category for Germany (format: "50_kg", "100_kg", etc.)
   */
  private findGermanyWeightCategory(pricing: { [key: string]: number | undefined }, weight: number): string | null {
    const weightCategories = Object.keys(pricing).sort((a, b) => {
      const weightA = this.extractGermanyWeightFromCategory(a);
      const weightB = this.extractGermanyWeightFromCategory(b);
      return weightA - weightB;
    });

    // Find the first category where weight is less than or equal to the category weight
    for (const category of weightCategories) {
      const categoryWeight = this.extractGermanyWeightFromCategory(category);
      if (weight <= categoryWeight) {
        return category;
      }
    }

    // If weight exceeds all categories, return the highest category
    return weightCategories[weightCategories.length - 1];
  }

  /**
   * Extract weight number from Germany category string like "50_kg", "100_kg"
   */
  private extractGermanyWeightFromCategory(category: string): number {
    const match = category.match(/(\d+)_kg/);
    return match ? parseInt(match[1]) : 0;
  }

  /**
   * Get the zone index (0-based)
   */
  private getZoneIndex(zones: any[], targetZone: any): number {
    return zones.indexOf(targetZone);
  }



  /**
   * Get Germany toll price based on weight
   * @param weight - The weight in kg
   * @returns The toll price or null if not found
   */
  private getGermanyTollPrice(weight: number): number | null {
    // Find the appropriate weight category for Germany toll rates
    const weightCategory = this.findGermanyWeightCategory(this.germanyTollData, weight);
    if (!weightCategory) {
      console.error(`Weight ${weight}kg exceeds maximum weight for Germany toll calculation`);
      return null;
    }

    const tollPrice = this.germanyTollData[weightCategory];
    if (tollPrice === undefined) {
      console.error(`No toll price found for weight category ${weightCategory}`);
      return null;
    }

    return tollPrice;
  }

  /**
   * Get toll price based on postal code and weight
   * @param postalCode - The postal code to look up
   * @param weight - The weight in kg
   * @returns The toll price or null if not found
   */
  private getAustriaTollPrice(postalCode: string, weight: number): number | null {
    // Get the first two digits of the postal code to find the zone
    const postalCodePrefix = postalCode.substring(0, 2);

    // Find the zone for this postal code
    const zone = this.austriaTollData.destinations_zone_map[postalCodePrefix];
    if (!zone) {
      console.error(`Postal code prefix ${postalCodePrefix} not found in toll destinations zone map`);
      return null;
    }

    // Find the appropriate weight band
    const weightBandIndex = this.findTollWeightBandIndex(weight);
    if (weightBandIndex === -1) {
      console.error(`Weight ${weight}kg exceeds maximum weight for toll calculation`);
      return null;
    }

    // Get the price for the zone and weight band
    const zonePrices = this.austriaTollData.toll_prices.zone_prices_per_shipment[zone.toString()];
    if (!zonePrices || !zonePrices[weightBandIndex]) {
      console.error(`No toll price found for zone ${zone} and weight band index ${weightBandIndex}`);
      return null;
    }

    return zonePrices[weightBandIndex];
  }

  /**
   * Find the weight band index for toll calculation
   * @param weight - The weight in kg
   * @returns The index of the weight band or -1 if not found
   */
  private findTollWeightBandIndex(weight: number): number {
    const weightBands = this.austriaTollData.toll_prices.weight_bands_kg;

    for (let i = 0; i < weightBands.length; i++) {
      const band = weightBands[i];
      if (weight >= band.from && weight <= band.to) {
        return i;
      }
    }

    // If weight exceeds all bands, return the last band index
    return weightBands.length - 1;
  }


  /**
  * Calculate parcel shipping cost based on a global rule:
  * - up to 10kg, up to 2000mm: €15.00
  * - 11-20kg, up to 2000mm: €21.00
  * - 21-31kg, up to 2000mm: €27.00
  * - Returns null if not possible (over 31kg or over 2000mm)
  * @param weight - parcel weight in kg
  * @param length - parcel length in mm
  * @returns the shipping cost in EUR or null if not possible
  */
  public getParcelShippingCost(weight: number, length: number): number | null {

    const parcelSizeFactor = 12;
    let cost: number | null = null;

    console.log(weight, length);
    if (length > 2000) {
      cost = null;
      return cost;
    }

    if (weight <= 10) {
      cost = 15.00 + parcelSizeFactor;
    } else if (weight > 10 && weight <= 20) {
      cost = 21.00 + parcelSizeFactor;
    } else if (weight > 20 && weight <= 31) {
      cost = 27.00 + parcelSizeFactor;
    } else {
      cost = null;
    }

    return cost;
  }

}
