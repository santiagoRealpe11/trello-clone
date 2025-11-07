import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CustomValidators {
  static MatchValidator(source: string, target: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const sourceCtrl = control.get(source);
      const targetCtrl = control.get(target);

      if (!sourceCtrl || !targetCtrl) return null;

      // Si el valor no coincide
      if (sourceCtrl.value !== targetCtrl.value) {
        // ⚠️ Marcar el error en el campo confirmPassword
        targetCtrl.setErrors({ mismatch: true });
        return { mismatch: true };
      } else {
        // ✅ Limpiar el error cuando coincidan
        if (targetCtrl.hasError('mismatch')) {
          targetCtrl.setErrors(null);
        }
        return null;
      }
    };
  }
}
