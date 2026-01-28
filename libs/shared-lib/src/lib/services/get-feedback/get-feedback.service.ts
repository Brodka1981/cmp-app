import { Injectable } from '@angular/core';
import { User } from '../../core/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class GetFeedbackService {
  loadGetFeedback(lang: string) {
    if (lang === 'en') {
      // @ts-ignore
      import('@/libs/shared-lib/src/lib/services/get-feedback/script/getFeedbackEn.js');
    } else {
      // @ts-ignore
      import('@/libs/shared-lib/src/lib/services/get-feedback/script/getFeedbackIt.js');
    }
  }

  openGetFeedback(user: User) {
    // @ts-ignore
    window['usabilla_live']('data', {
      custom: {
        Username: user.userName
      }
    });
    // @ts-ignore
    window['usabilla_live']('click');
  }
}
