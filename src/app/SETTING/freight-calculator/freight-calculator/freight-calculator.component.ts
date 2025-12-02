import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FreightService } from 'src/app/SERVICES/freight/freight.service';
import { AlertService } from 'src/app/_alert';

@Component({
  selector: 'app-freight-calculator',
  templateUrl: './freight-calculator.component.html',
  styleUrls: ['./freight-calculator.component.css'],
  standalone: false
})
export class FreightCalculatorComponent implements OnInit {
  freightForm: FormGroup;
  calculatedCost: number | null = null;
  isCalculating: boolean = false;

  // Comco EPP GmbH (Austria) 5400
  // COMCO Nylon GmbH (Germany) 56133
  originOptions = [
    { code: 'AT', name: 'COMCO EPP GmbH (Austria)' },
    { code: 'DE', name: 'COMCO Nylon GmbH (Germany)' }
  ];

  countryOptions = [
    { code: 'AT', name: 'Austria (AT)' },
    { code: 'BE', name: 'Belgium (BE)' },
    { code: 'BG', name: 'Bulgaria (BG)' },
    { code: 'CY', name: 'Cyprus (CY)' },
    { code: 'CZ', name: 'Czechia (CZ)' },
    { code: 'DE', name: 'Germany (DE)' },
    { code: 'DK', name: 'Denmark (DK)' },
    { code: 'EE', name: 'Estonia (EE)' },
    { code: 'EL', name: 'Greece (EL)' },
    { code: 'ES', name: 'Spain (ES)' },
    { code: 'FI', name: 'Finland (FI)' },
    { code: 'FR', name: 'France (FR)' },
    { code: 'HR', name: 'Croatia (HR)' },
    { code: 'HU', name: 'Hungary (HU)' },
    { code: 'IE', name: 'Ireland (IE)' },
    { code: 'IT', name: 'Italy (IT)' },
    { code: 'LT', name: 'Lithuania (LT)' },
    { code: 'LU', name: 'Luxembourg (LU)' },
    { code: 'LV', name: 'Latvia (LV)' },
    { code: 'MT', name: 'Malta (MT)' },
    { code: 'NL', name: 'The Netherlands (NL)' },
    { code: 'PL', name: 'Poland (PL)' },
    { code: 'PT', name: 'Portugal (PT)' },
    { code: 'RO', name: 'Romania (RO)' },
    { code: 'SE', name: 'Sweden (SE)' },
    { code: 'SI', name: 'Slovenia (SI)' },
    { code: 'SK', name: 'Slovakia (SK)' },
    { code: 'XI', name: 'Northern Ireland (XI)' }
  ];

  constructor(
    private formBuilder: FormBuilder,
    private freightService: FreightService,
    protected alertService: AlertService
  ) {
    this.freightForm = this.formBuilder.group({
      origin: ['AT', Validators.required],
      countryCode: ['AT', Validators.required],
      postalCode: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
      weight: ['', [Validators.required, Validators.min(0.1)]],
      length: ['', [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
  }

  calculateFreight(): void {
    if (this.freightForm.valid) {
      this.isCalculating = true;
      this.calculatedCost = null;

      const formValue = this.freightForm.value;
      const origin = formValue.origin;
      const countryCode = formValue.countryCode;
      const postalCode = formValue.postalCode;
      const weight = parseFloat(formValue.weight);
      const length = parseFloat(formValue.length);

      try {
        const cost = this.freightService.calculateShippingCost(
          origin,
          countryCode,
          postalCode,
          weight,
          length
        );
        
        this.calculatedCost = cost;
        this.alertService.success('Freight cost calculated successfully');
      } catch (error) {
        console.error('Error calculating freight:', error);
        this.alertService.error('Error calculating freight cost. Please check your inputs.');
      } finally {
        this.isCalculating = false;
      }
    } else {
      this.alertService.warn('Please fill in all required fields correctly');
      this.markFormGroupTouched(this.freightForm);
    }
  }

  resetForm(): void {
    this.freightForm.reset({
      origin: 'AT',
      countryCode: 'AT',
      postalCode: '',
      weight: '',
      length: ''
    });
    this.calculatedCost = null;
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }
}
