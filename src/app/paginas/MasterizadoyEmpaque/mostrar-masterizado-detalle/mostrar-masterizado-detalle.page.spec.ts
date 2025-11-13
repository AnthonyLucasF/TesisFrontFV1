import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MostrarMasterizadoDetallePage } from './mostrar-masterizado-detalle.page';

describe('MostrarMasterizadoDetallePage', () => {
  let component: MostrarMasterizadoDetallePage;
  let fixture: ComponentFixture<MostrarMasterizadoDetallePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MostrarMasterizadoDetallePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
