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
  @Input() color: 'primary' | 'success' | 'danger' | 'secondary' | 'ghost' | 'icon-only' =
    'primary';
  @Input() type: 'submit' | 'button' | 'reset' = 'button';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() fullWidth: boolean = false;
  @Input() icon?: IconDefinition;
  @Input() iconPosition: 'left' | 'right' | 'only' = 'left';
  @Input() textAlign: 'left' | 'center' | 'right' = 'center';
  @Input() class: string = ''; // Nueva propiedad para clases adicionales

  get hostClasses() {
    return `block ${this.class}`;
  }

  get buttonClasses() {
    const classes: string[] = [];

    // Width
    if (this.fullWidth) {
      classes.push('w-full');
    }

    // Text alignment
    const alignmentClasses = {
      left: 'text-left justify-start',
      center: 'text-center justify-center',
      right: 'text-right justify-end',
    };
    classes.push(alignmentClasses[this.textAlign]);

    // Size
    const sizeClasses = {
      sm: 'px-3 py-2 text-sm',
      md: 'px-5 py-2.5 text-sm',
      lg: 'px-6 py-3 text-base',
    };
    classes.push(sizeClasses[this.size]);

    // Icon handling
    if (this.icon) {
      classes.push('flex items-center');
      if (this.iconPosition !== 'only') {
        classes.push('gap-2');
      }
    }

    // Color/variant styles
    if (this.disabled) {
      classes.push('bg-gray-400 cursor-not-allowed text-white');
    } else {
      const colorClasses = {
        primary: 'bg-primary-600 hover:bg-primary-700 text-white',
        success: 'bg-success-600 hover:bg-success-700 text-white',
        danger: 'bg-danger-600 hover:bg-danger-700 text-white',
        secondary: 'bg-[#22272b] hover:bg-[#2a2f34] text-white',
        ghost: 'bg-transparent hover:bg-white/10 text-white',
        'icon-only': 'bg-transparent hover:bg-white/10 text-gray-400 hover:text-white p-2',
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
}
