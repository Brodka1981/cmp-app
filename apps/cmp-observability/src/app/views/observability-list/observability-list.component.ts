import {Component, inject} from '@angular/core';
import {Router} from '@angular/router';
import {AruButtonInterface} from '@morningstar/morningstar/elements';
import {ObservabilityListService} from '../../core/services/observability-list.service';
import {ObservabilityCard} from './observability-card';

@Component({
  selector: 'aru-observability-observability-list',
  templateUrl: './observability-list.component.html',
  styleUrls: ['./observability-list.component.scss'],
  standalone: false
})
export class ObservabilityListComponent {
  private router = inject(Router);
  private observabilityListService = inject(ObservabilityListService);

  observabilityList: ObservabilityCard[] = [];
  buttons: AruButtonInterface[] = [];

  ngOnInit() {
    this.observabilityListService.getObservabilityList().subscribe(
      (list) => {
        this.observabilityList = list;
      },
      (error) => {
        console.error(error);
      }
    );
  }

  goToObservability(id: any) {
    this.router.navigate(['observability/monitoring/performance/' + id]);
  }
}
