import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MateriaprimaPage } from './materiaprima.page';

describe('MateriaprimaPage', () => {
  let component: MateriaprimaPage;
  let fixture: ComponentFixture<MateriaprimaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MateriaprimaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
