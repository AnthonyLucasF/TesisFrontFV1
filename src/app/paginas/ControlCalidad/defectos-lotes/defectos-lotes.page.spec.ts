import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DefectosLotesPage } from './defectos-lotes.page';

describe('DefectosLotesPage', () => {
  let component: DefectosLotesPage;
  let fixture: ComponentFixture<DefectosLotesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DefectosLotesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
