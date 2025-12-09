import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionstageComponent } from './gestionstage.component';

describe('GestionstageComponent', () => {
  let component: GestionstageComponent;
  let fixture: ComponentFixture<GestionstageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GestionstageComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestionstageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
