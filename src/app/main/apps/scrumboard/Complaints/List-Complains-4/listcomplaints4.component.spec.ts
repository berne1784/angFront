import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { Listcomplaints4Component } from './listcomplaints4.component';



describe('Listcomplaints4Component', () => {
  let component: Listcomplaints4Component;
  let fixture: ComponentFixture<Listcomplaints4Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Listcomplaints4Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Listcomplaints4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
