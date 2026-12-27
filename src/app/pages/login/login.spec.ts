import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import {
  createMockKeycloak,
  MockKeycloakInstance,
  provideMockKeycloak,
} from '@core/auth/testing/keycloak-test.mock';
import { Login } from './login';

describe('Login', () => {
  let keycloak: MockKeycloakInstance;

  beforeEach(async () => {
    localStorage.clear();
    keycloak = createMockKeycloak();
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [provideRouter([]), provideMockKeycloak(keycloak)],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should redirect to Keycloak login and display error banner on connection failure', async () => {
    const fixture = TestBed.createComponent(Login);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('RSS Angular Keycloak');
    expect(el.textContent).toContain('RssRealm');

    const submitBtn = el.querySelector<HTMLButtonElement>('.login-submit');
    submitBtn?.click();
    await fixture.whenStable();
    expect(keycloak.login).toHaveBeenCalledTimes(1);

    keycloak.login.mockRejectedValueOnce(new Error('Keycloak offline'));
    const component = fixture.componentInstance as unknown as {
      login: () => Promise<void>;
    };
    await component.login();
    fixture.detectChanges();
    expect(el.textContent).toContain('Não foi possível redirecionar para o Keycloak');
  });
});
