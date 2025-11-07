import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

@Component({
  selector: 'app-btn',
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './btn.html',
  standalone: true,
  host: {
    '[class]': 'hostClasses',
  },
})
export class Btn {
  @Input() disabled: boolean = false;
  @Input() loading: boolean = false; // ← Agregar esta propiedad
  @Input() color: 'primary' | 'success' | 'danger' | 'secondary' | 'ghost' | 'icon-only' =
    'primary';
  @Input() type: 'submit' | 'button' | 'reset' = 'button';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() fullWidth = false;
  @Input() icon?: IconDefinition;
  @Input() iconPosition: 'left' | 'right' | 'only' = 'left';
  @Input() textAlign: 'left' | 'center' | 'right' = 'center';
  @Input() class: string = '';

  get hostClasses() {
    return `block ${this.class}`;
  }

  get buttonClasses() {
    const classes: string[] = [];

    if (this.fullWidth) {
      classes.push('w-full');
    }

    const alignmentClasses = {
      left: 'text-left justify-start',
      center: 'text-center justify-center',
      right: 'text-right justify-end',
    };
    classes.push(alignmentClasses[this.textAlign]);

    const sizeClasses = {
      sm: 'px-3 py-2 text-sm',
      md: 'px-5 py-2.5 text-sm',
      lg: 'px-6 py-3 text-base',
    };
    classes.push(sizeClasses[this.size]);

    if (this.icon) {
      classes.push('flex items-center');
      if (this.iconPosition !== 'only') {
        classes.push('gap-2');
      }
    }

    if (this.disabled || this.loading) {
      // ← Agregar loading
      classes.push('bg-gray-400 cursor-not-allowed text-white');
    } else {
      const colorClasses = {
        primary: 'bg-blue-600 hover:bg-blue-700 text-white',
        success: 'bg-green-600 hover:bg-green-700 text-white',
        danger: 'bg-red-600 hover:bg-red-700 text-white',
        secondary: 'bg-gray-800 hover:bg-gray-900 text-white',
        ghost: 'bg-transparent hover:bg-gray-100 text-gray-700',
        'icon-only': 'bg-transparent hover:bg-gray-100 text-gray-500 hover:text-gray-800 p-2',
      };
      classes.push(colorClasses[this.color]);
    }

    return classes.join(' ');
  }

  get iconClasses() {
    const classes: string[] = [];

    if (this.color === 'secondary' || this.color === 'ghost') {
      classes.push('text-gray-400');
    }

    if (this.iconPosition === 'only') {
      classes.push('text-lg');
    }

    return classes.join(' ');
  }

  get isDisabled() {
    return this.disabled || this.loading;
  }
}
