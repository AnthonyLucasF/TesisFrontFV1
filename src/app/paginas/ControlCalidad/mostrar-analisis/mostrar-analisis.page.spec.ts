import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MostrarAnalisisPage } from './mostrar-analisis.page';

describe('MostrarAnalisisPage', () => {
  let component: MostrarAnalisisPage;
  let fixture: ComponentFixture<MostrarAnalisisPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MostrarAnalisisPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
