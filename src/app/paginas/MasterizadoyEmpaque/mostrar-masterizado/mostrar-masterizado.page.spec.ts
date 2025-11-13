import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MostrarMasterizadoPage } from './mostrar-masterizado.page';

describe('MostrarMasterizadoPage', () => {
  let component: MostrarMasterizadoPage;
  let fixture: ComponentFixture<MostrarMasterizadoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MostrarMasterizadoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
