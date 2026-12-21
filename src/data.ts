// Sample data only (taken from the Pocket HRMS proposal screens).
import type { Role, Session } from './types';

export const USERS: Record<Role, Session> = {
  employee: { role: 'employee', name: 'Rahul Sharma', title: 'Sr. Software Engineer' },
  manager: { role: 'manager', name: 'Neha Verma', title: 'Engineering Manager' },
  hr: { role: 'hr', name: 'Anita Kulkarni', title: 'HR Head' },
};

export const TEAM_ATTENDANCE = [
  { name: 'Rahul Sharma', detail: 'WFO · In 09:12 · Wi-Fi', status: 'Present' },
  { name: 'Vikram Singh', detail: 'WFO · In 09:52 · Geofence', status: 'Late' },
  { name: 'Priya Nair', detail: 'WFH · In 09:05 · waiting for you', status: 'Pending' },
  { name: 'Meera Joshi', detail: 'Offsite · Client site · photo ✓', status: 'Present' },
  { name: 'Arjun Desai', detail: 'Sick leave', status: 'Leave' },
  { name: 'Karan Mehta', detail: 'Wi-Fi seen, GPS 3 km away', status: 'Flagged' },
] as const;

export const CALENDAR_DEC_2026: Record<number, string> = {
  1: 'WFO', 2: 'WFO', 3: 'WFH', 4: 'WFO', 5: 'OFF', 6: 'OFF',
  7: 'MISS', 8: 'LATE', 9: 'WFO', 10: 'WFO', 11: 'OFFSITE', 12: 'OFF', 13: 'OFF',
  14: 'WFO', 15: 'WFO', 16: 'WFH', 17: 'WFO', 18: 'WFO', 19: 'OFF', 20: 'OFF',
};

export const PAYSLIP_NOV_2026 = {
  month: 'Nov 2026',
  net: 78450,
  paidDays: 30,
  lop: 0,
  earnings: [
    ['Basic', 45000],
    ['HRA', 22500],
    ['Special allowance', 21750],
  ] as [string, number][],
  deductions: [
    ['Provident fund', 5400],
    ['Professional tax', 200],
    ['Income tax (TDS)', 5200],
  ] as [string, number][],
};

export const PAYROLL_RUN = {
  month: 'November 2026',
  checks: [
    { label: 'Attendance locked by managers', value: '42/42', ok: true },
    { label: 'Leave & LOP synced', value: 'Done', ok: true },
    { label: 'Approved expenses added', value: '₹ 4.2 L', ok: true },
    { label: 'Joiners / exits / revisions', value: '3 to review', ok: false },
  ],
  employees: 1248,
  gross: '₹ 6.82 Cr',
  deductions: '₹ 0.91 Cr',
  net: '₹ 5.91 Cr',
};

export const CANDIDATES = [
  { name: 'Priya Nair', role: 'Java Developer', detail: 'Joins 05 Jan · documents 4/7', status: 'Pre-joining' },
  { name: 'Karan Mehta', role: 'Sales Manager', detail: 'Offer sent 08 Dec · opened', status: 'Viewed' },
  { name: 'Amit Kulkarni', role: 'HR Executive', detail: 'Joins 12 Jan · documents 7/7', status: 'Ready' },
  { name: 'Rohan Das', role: 'UI Designer', detail: 'Offer sent 01 Dec', status: 'Expired' },
  { name: 'Sana Shaikh', role: 'Accountant', detail: 'Reason: counter offer', status: 'Declined' },
];

export const inr = (n: number) => '₹ ' + n.toLocaleString('en-IN');
