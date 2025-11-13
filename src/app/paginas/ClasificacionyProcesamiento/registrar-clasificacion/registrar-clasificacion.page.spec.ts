import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistrarClasificacionPage } from './registrar-clasificacion.page';

describe('RegistrarClasificacionPage', () => {
  let component: RegistrarClasificacionPage;
  let fixture: ComponentFixture<RegistrarClasificacionPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RegistrarClasificacionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
