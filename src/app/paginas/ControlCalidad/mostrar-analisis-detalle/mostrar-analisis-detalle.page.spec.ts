import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MostrarAnalisisDetallePage } from './mostrar-analisis-detalle.page';

describe('MostrarAnalisisDetallePage', () => {
  let component: MostrarAnalisisDetallePage;
  let fixture: ComponentFixture<MostrarAnalisisDetallePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MostrarAnalisisDetallePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
