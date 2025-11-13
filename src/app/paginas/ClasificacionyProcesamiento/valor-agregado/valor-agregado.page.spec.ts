import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ValorAgregadoPage } from './valor-agregado.page';

describe('ValorAgregadoPage', () => {
  let component: ValorAgregadoPage;
  let fixture: ComponentFixture<ValorAgregadoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ValorAgregadoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
