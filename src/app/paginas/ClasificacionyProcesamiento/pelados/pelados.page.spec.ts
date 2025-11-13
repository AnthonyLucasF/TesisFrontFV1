import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PeladosPage } from './pelados.page';

describe('PeladosPage', () => {
  let component: PeladosPage;
  let fixture: ComponentFixture<PeladosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PeladosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
