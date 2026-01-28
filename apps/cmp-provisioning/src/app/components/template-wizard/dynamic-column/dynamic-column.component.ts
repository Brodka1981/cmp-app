import {BreakpointObserver} from '@angular/cdk/layout';
import {Component, Input, OnDestroy, OnInit, inject} from '@angular/core';
@Component({
  selector: 'aru-dynamic-column',
  templateUrl: './dynamic-column.component.html',
  styleUrls: ['./dynamic-column.component.scss'],
  standalone: false
})
export class DynamicColumnComponent implements OnInit, OnDestroy {
  breakpointObserver = inject(BreakpointObserver);

  @Input() index?: number;
  @Input() fieldset: any;
  columnsWidth = '';
  ngOnInit() {
    // this.columnsResize();
  }

  ngOnDestroy() {
    //this.breakpointSubscription.unsubscribe();
  }

  // columnsResize(): void {
  //   this.breakpointSubscription = this.breakpointObserver
  //     .observe([
  //       Breakpoints.HandsetPortrait,
  //       Breakpoints.TabletPortrait,
  //       Breakpoints.Small
  //     ])
  //     .subscribe((state: BreakpointState) => {
  //       if (state.matches) {
  //         this.columnsWidth = '1fr';
  //       } else {
  //         if (this.fieldset?.columns) {
  //           if (this.fieldset?.columns.length > 1) {
  //             this.columnsWidth = this.fieldset?.columns
  //               .map((column: any) => column?.width)
  //               .join('fr ')
  //               .concat('fr');
  //           }
  //         }
  //       }
  //     });
  // }
}
