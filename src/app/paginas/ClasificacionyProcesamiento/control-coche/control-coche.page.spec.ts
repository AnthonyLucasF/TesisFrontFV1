import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ControlCochePage } from './control-coche.page';

describe('ControlCochePage', () => {
  let component: ControlCochePage;
  let fixture: ComponentFixture<ControlCochePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ControlCochePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
