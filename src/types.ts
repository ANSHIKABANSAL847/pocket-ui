export type Role = 'employee' | 'manager' | 'hr';

export type ZoneName = 'shell' | 'attendance' | 'payroll' | 'onboarding';

export interface Session {
  role: Role;
  name: string;
  title: string;
}
