/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { VisorDocComponent } from './visor-doc.component';

describe('VisorDocComponent', () => {
  let component: VisorDocComponent;
  let fixture: ComponentFixture<VisorDocComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ VisorDocComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VisorDocComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
