import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistrarMasterizadoPage } from './registrar-masterizado.page';

describe('RegistrarMasterizadoPage', () => {
  let component: RegistrarMasterizadoPage;
  let fixture: ComponentFixture<RegistrarMasterizadoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RegistrarMasterizadoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
