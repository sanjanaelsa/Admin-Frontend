import { Component, Input } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { ValidationService } from '../SERVICES/validation.service';

@Component({
    selector: 'control-messages',
    template: `@if (errorMessage !== null) {<div style="color: red;">{{errorMessage}}</div>}`,
    standalone: false
})
export class ControlMessagesComponent {
  @Input() control:any= FormControl;
  constructor() { }

  get errorMessage() {
    for (let propertyName in this.control.errors) {
      if (this.control.errors.hasOwnProperty(propertyName) && this.control.touched) {
        return ValidationService.getValidatorErrorMessage(propertyName, this.control.errors[propertyName]);
      }
    }

    return null;
  }
}