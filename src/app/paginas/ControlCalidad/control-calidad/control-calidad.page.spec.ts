import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ControlCalidadPage } from './control-calidad.page';

describe('ControlCalidadPage', () => {
  let component: ControlCalidadPage;
  let fixture: ComponentFixture<ControlCalidadPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ControlCalidadPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
