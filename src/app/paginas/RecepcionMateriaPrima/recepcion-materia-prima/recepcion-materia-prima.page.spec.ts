import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecepcionMateriaPrimaPage } from './recepcion-materia-prima.page';

describe('RecepcionMateriaPrimaPage', () => {
  let component: RecepcionMateriaPrimaPage;
  let fixture: ComponentFixture<RecepcionMateriaPrimaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RecepcionMateriaPrimaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
