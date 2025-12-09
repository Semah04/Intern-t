/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { ListjournalComponent } from './listjournal.component';

describe('ListjournalComponent', () => {
  let component: ListjournalComponent;
  let fixture: ComponentFixture<ListjournalComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListjournalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListjournalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
