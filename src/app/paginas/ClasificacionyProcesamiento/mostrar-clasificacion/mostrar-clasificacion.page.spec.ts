import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MostrarClasificacionPage } from './mostrar-clasificacion.page';

describe('MostrarClasificacionPage', () => {
  let component: MostrarClasificacionPage;
  let fixture: ComponentFixture<MostrarClasificacionPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MostrarClasificacionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
