import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChatSdoComponent } from './chat-sdo.component';

describe('ChatSdoComponent', () => {
  let component: ChatSdoComponent;
  let fixture: ComponentFixture<ChatSdoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChatSdoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChatSdoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
