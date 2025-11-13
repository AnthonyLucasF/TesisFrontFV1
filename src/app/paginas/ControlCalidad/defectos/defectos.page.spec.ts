import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DefectosPage } from './defectos.page';

describe('DefectosPage', () => {
  let component: DefectosPage;
  let fixture: ComponentFixture<DefectosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DefectosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
