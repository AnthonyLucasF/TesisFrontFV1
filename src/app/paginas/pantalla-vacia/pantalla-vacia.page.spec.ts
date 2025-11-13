import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PantallaVaciaPage } from './pantalla-vacia.page';

describe('PantallaVaciaPage', () => {
  let component: PantallaVaciaPage;
  let fixture: ComponentFixture<PantallaVaciaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PantallaVaciaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
