import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrupoList } from './grupo-list';

describe('GrupoList', () => {
  let component: GrupoList;
  let fixture: ComponentFixture<GrupoList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GrupoList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GrupoList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
