import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OverlayModule, CdkOverlayOrigin } from '@angular/cdk/overlay';
import { CdkAccordionModule } from '@angular/cdk/accordion';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule, FormsModule, OverlayModule, CdkAccordionModule],
  templateUrl: './navbar.html',
})
export class Navbar {
  searchQuery = '';
  isOpen = false;
  isOpenInfo = false;
  isOpenNoti = false;
  isOpenMega = false;
  showOnlyUnread = false;
  showSubMenu: boolean = false;
  showThemeSubmenu: boolean = false;
  selectedTheme: string = 'system';
  
  faChevronLeft = faChevronLeft;
  faChevronRight = faChevronRight;
  
  @ViewChild('themeOverlay') themeOverlay!: CdkOverlayOrigin;
  
  user = {
    name: 'Usuario',
    email: 'usuario@example.com',
  };

  // Método para cerrar todos los overlays
  closeAllOverlays() {
    this.isOpen = false;
    this.isOpenInfo = false;
    this.isOpenNoti = false;
    this.isOpenMega = false;
    this.showThemeSubmenu = false;
  }

  toggleNotiMenu() {
    if (this.isOpenNoti) {
      this.isOpenNoti = false;
    } else {
      this.closeAllOverlays();
      this.isOpenNoti = true;
    }
  }

  toggleMenu() {
    if (this.isOpen) {
      this.isOpen = false;
      this.showThemeSubmenu = false;
    } else {
      this.closeAllOverlays();
      this.isOpen = true;
    }
  }

  toggleBodyMenu() {
    if (this.isOpenInfo) {
      this.isOpenInfo = false;
    } else {
      this.closeAllOverlays();
      this.isOpenInfo = true;
    }
  }

  toggleMega() {
    if (this.isOpenMega) {
      this.isOpenMega = false;
    } else {
      this.closeAllOverlays();
      this.isOpenMega = true;
    }
  }

  openSubMenu() {
    this.showSubMenu = true;
  }
  
  closeSubMenu() {
    this.showSubMenu = false;
  }
  
  closeMenu() {
    this.isOpen = false;
    this.showThemeSubmenu = false;
  }

  toggleThemeSubmenu() {
    this.showThemeSubmenu = !this.showThemeSubmenu;
  }

  closeThemeSubmenu() {
    this.showThemeSubmenu = false;
  }

  selectTheme(theme: string) {
    this.selectedTheme = theme;
    this.showThemeSubmenu = false;
    
    console.log('Tema seleccionado:', theme);
    
    if (theme === 'light') {
      document.documentElement.classList.remove('dark');
    } else if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (theme === 'system') {
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }

  onCreate() {
    // Implementar funcionalidad de crear
  }
}