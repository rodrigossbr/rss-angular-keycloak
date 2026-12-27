import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '@core/auth';
import {
  createMockKeycloak,
  MockKeycloakInstance,
  provideMockKeycloak,
} from '@core/auth/testing/keycloak-test.mock';
import { Forbidden } from './forbidden';

describe('Forbidden', () => {
  let keycloak: MockKeycloakInstance;

  beforeEach(async () => {
    localStorage.clear();
    keycloak = createMockKeycloak();
    await TestBed.configureTestingModule({
      imports: [Forbidden],
      providers: [provideRouter([]), provideMockKeycloak(keycloak)],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should display HTTP 403 roles info and allow switching account via Keycloak logout', async () => {
    const auth = TestBed.inject(AuthService);
    keycloak.authenticateAs('user');
    auth.syncUser();

    const fixture = TestBed.createComponent(Forbidden);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('HTTP 403');
    expect(el.textContent).toContain('admin');

    const switchBtn = el.querySelector<HTMLButtonElement>('button.rss-btn-primary');
    switchBtn?.click();
    await fixture.whenStable();

    expect(keycloak.logout).toHaveBeenCalledTimes(1);
  });
});
