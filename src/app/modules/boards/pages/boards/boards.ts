import { Component } from '@angular/core';
import { Navbar } from '../../../../components/navbar/navbar';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTrello } from '@fortawesome/free-brands-svg-icons';
import {
  faBox,
  faWaveSquare,
  faChevronDown,
  faXmark,
  faUser,
  faGear,
  faTableCells,
  faUsers,
  faCreditCard,
} from '@fortawesome/free-solid-svg-icons';
import { CdkAccordionModule } from '@angular/cdk/accordion';
@Component({
  selector: 'app-boards',
  standalone: true,
  imports: [Navbar, FontAwesomeModule, CdkAccordionModule],
  templateUrl: './boards.html',
})
export class Boards {
  faTrello = faTrello;
  faBox = faBox;
  faWaveSquare = faWaveSquare;
  faChevronDown = faChevronDown;
  faXmark = faXmark;
  faUser = faUser;
  faGear = faGear;
  faTableCells = faTableCells;
  faUsers = faUsers;
  faCreditCard = faCreditCard;
}
