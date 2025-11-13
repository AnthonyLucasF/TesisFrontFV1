import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MasterizadoPage } from './masterizado.page';

describe('MasterizadoPage', () => {
  let component: MasterizadoPage;
  let fixture: ComponentFixture<MasterizadoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MasterizadoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
