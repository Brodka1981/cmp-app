import {Component, inject} from '@angular/core';
import {Router} from '@angular/router';

@Component({
  selector: 'aru-not-available',
  templateUrl: './not-available.component.html',
  styleUrls: ['./not-available.component.scss'],
  standalone: false
})
export class NotAvailableComponent {
  private router = inject(Router);

  goToRoute() {
    this.router.navigate(['/dashboard']);
  }
}
