import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DefectoPage } from './defecto.page';

describe('DefectoPage', () => {
  let component: DefectoPage;
  let fixture: ComponentFixture<DefectoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DefectoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
