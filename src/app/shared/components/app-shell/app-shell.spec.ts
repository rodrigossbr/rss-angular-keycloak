import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '@core/auth';
import {
  createMockKeycloak,
  MockKeycloakInstance,
  provideMockKeycloak,
} from '@core/auth/testing/keycloak-test.mock';
import { I18nService } from '@core/services/i18n/i18n.service';
import { AppShell } from './app-shell';

describe('AppShell', () => {
  let keycloak: MockKeycloakInstance;

  beforeEach(async () => {
    localStorage.clear();
    keycloak = createMockKeycloak();
    await TestBed.configureTestingModule({
      imports: [AppShell],
      providers: [provideRouter([]), provideMockKeycloak(keycloak)],
    }).compileComponents();
    TestBed.inject(I18nService).setLang('pt');
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should render navigation, toggle theme & language, and trigger Keycloak logout', async () => {
    const auth = TestBed.inject(AuthService);
    keycloak.authenticateAs('admin');
    auth.syncUser();

    const fixture = TestBed.createComponent(AppShell);
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Rodrigo da Silva Santos');
    expect(el.textContent).toContain('Keycloak');
    expect(el.textContent).toContain('Token JWT');

    const langBtn = el.querySelector<HTMLButtonElement>('.lang-btn');
    langBtn?.click();
    fixture.detectChanges();
    expect(el.textContent).toContain('JWT Token');

    langBtn?.click();
    fixture.detectChanges();
    expect(el.textContent).toContain('Token JWT');

    const themeBtn = el.querySelector<HTMLButtonElement>('.icon-btn');
    themeBtn?.click();
    fixture.detectChanges();
    expect(document.documentElement.classList.contains('light-theme')).toBe(true);

    const component = fixture.componentInstance as unknown as {
      logout: () => Promise<void>;
    };
    await component.logout();
    expect(keycloak.logout).toHaveBeenCalledTimes(1);
  });
});
