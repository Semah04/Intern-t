import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllRendezvousComponent } from './all-rendezvous.component';

describe('AllRendezvousComponent', () => {
  let component: AllRendezvousComponent;
  let fixture: ComponentFixture<AllRendezvousComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AllRendezvousComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllRendezvousComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
