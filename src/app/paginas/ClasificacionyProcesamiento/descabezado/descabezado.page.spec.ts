import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DescabezadoPage } from './descabezado.page';

describe('DescabezadoPage', () => {
  let component: DescabezadoPage;
  let fixture: ComponentFixture<DescabezadoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DescabezadoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
