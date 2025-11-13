import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MostrarClasificacionDetallePage } from './mostrar-clasificacion-detalle.page';

describe('MostrarClasificacionDetallePage', () => {
  let component: MostrarClasificacionDetallePage;
  let fixture: ComponentFixture<MostrarClasificacionDetallePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MostrarClasificacionDetallePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
