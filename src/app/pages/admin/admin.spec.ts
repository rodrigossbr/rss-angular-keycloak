import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '@core/auth';
import {
  createMockKeycloak,
  MockKeycloakInstance,
  provideMockKeycloak,
} from '@core/auth/testing/keycloak-test.mock';
import { I18nService } from '@core/services/i18n/i18n.service';
import { Admin } from './admin';

describe('Admin', () => {
  let keycloak: MockKeycloakInstance;

  beforeEach(async () => {
    localStorage.clear();
    keycloak = createMockKeycloak();
    await TestBed.configureTestingModule({
      imports: [Admin],
      providers: [provideRouter([]), provideMockKeycloak(keycloak)],
    }).compileComponents();
    TestBed.inject(I18nService).setLang('pt');
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should render admin console and security policy checklist', () => {
    const auth = TestBed.inject(AuthService);
    keycloak.authenticateAs('admin');
    auth.syncUser();

    const fixture = TestBed.createComponent(Admin);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Console Administrativo (RBAC)');
    expect(el.querySelectorAll('.policy-item')).toHaveLength(5);
  });
});
