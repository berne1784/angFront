import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { Listcomplaints5Component } from './listcomplaints5.component';



describe('Listcomplaints5Component', () => {
  let component: Listcomplaints5Component;
  let fixture: ComponentFixture<Listcomplaints5Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Listcomplaints5Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Listcomplaints5Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
