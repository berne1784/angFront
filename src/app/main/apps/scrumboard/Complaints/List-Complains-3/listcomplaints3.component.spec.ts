import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { Listcomplaints3Component } from './listcomplaints3.component';



describe('Listcomplaints3Component', () => {
  let component: Listcomplaints3Component;
  let fixture: ComponentFixture<Listcomplaints3Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Listcomplaints3Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Listcomplaints3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
