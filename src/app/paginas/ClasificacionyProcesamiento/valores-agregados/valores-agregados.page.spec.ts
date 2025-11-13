import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ValoresAgregadosPage } from './valores-agregados.page';

describe('ValoresAgregadosPage', () => {
  let component: ValoresAgregadosPage;
  let fixture: ComponentFixture<ValoresAgregadosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ValoresAgregadosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
