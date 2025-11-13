import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistrarAnalisisPage } from './registrar-analisis.page';

describe('RegistrarAnalisisPage', () => {
  let component: RegistrarAnalisisPage;
  let fixture: ComponentFixture<RegistrarAnalisisPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RegistrarAnalisisPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
