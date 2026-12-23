import { fireEvent, renderRouter, screen, within } from 'expo-router/testing-library';

import { getComplianceSnapshot } from '@/features/reports/mock';

async function renderReports(initialUrl = '/reports') {
  return renderRouter({ appDir: 'src/app', overrides: {} }, { initialUrl });
}

describe('reports and compliance monitoring', () => {
  it('navigates from Dashboard View all Reports and shows reconciled status cards', async () => {
    const app = await renderRouter({ appDir: 'src/app', overrides: {} }, { initialUrl: '/' });
    const reportCard = screen.getByTestId('dashboard-report-status');
    await fireEvent.press(within(reportCard).getByText('View all'));
    expect(app.getPathname()).toBe('/reports');

    const snapshot = getComplianceSnapshot();
    expect(screen.getByTestId('reports-total')).toBeOnTheScreen();
    expect(screen.getByText(String(snapshot.total))).toBeOnTheScreen();
    expect(screen.getByTestId('reports-status-approved')).toBeOnTheScreen();
    expect(screen.getByTestId('reports-status-rejected')).toBeOnTheScreen();
    expect(screen.getByTestId('reports-status-overdue')).toBeOnTheScreen();
    expect(screen.getByTestId('compliance-summary')).toBeOnTheScreen();
  });

  it('searches by licence number or holder and shows empty state with reset', async () => {
    await renderReports();
    await fireEvent.changeText(screen.getByTestId('report-search'), 'Abyssinia Minerals');
    expect(screen.getByTestId('report-record-RPT-2026-0401')).toBeOnTheScreen();
    expect(screen.queryByTestId('report-record-RPT-2026-0402')).toBeNull();

    await fireEvent.changeText(screen.getByTestId('report-search'), 'no-such-holder');
    expect(screen.getByTestId('report-empty')).toBeOnTheScreen();
    await fireEvent.press(screen.getByTestId('report-reset-filters'));
    expect(screen.getByTestId('report-record-RPT-2026-0402')).toBeOnTheScreen();
  });

  it('filters by status, report type, region and reporting period', async () => {
    await renderReports();
    await fireEvent.press(screen.getByTestId('report-filter-status-overdue'));
    expect(screen.getByTestId('report-record-RPT-2025-0103')).toBeOnTheScreen();
    expect(screen.queryByTestId('report-record-RPT-2026-0401')).toBeNull();

    await fireEvent.press(screen.getByTestId('report-reset-filters'));
    await fireEvent.press(screen.getByTestId('report-filter-type-quarterly-progress-report'));
    expect(screen.getByTestId('report-record-RPT-2026-0401')).toBeOnTheScreen();
    expect(screen.queryByTestId('report-record-RPT-2026-0402')).toBeNull();

    await fireEvent.press(screen.getByTestId('report-reset-filters'));
    await fireEvent.press(screen.getByTestId('report-filter-region-tigray'));
    expect(screen.getByTestId('report-record-RPT-2026-0302')).toBeOnTheScreen();
    expect(screen.queryByTestId('report-record-RPT-2026-0401')).toBeNull();

    await fireEvent.press(screen.getByTestId('report-reset-filters'));
    await fireEvent.press(screen.getByTestId('report-filter-period-q4-2025'));
    expect(screen.getByTestId('report-record-RPT-2025-0101')).toBeOnTheScreen();
    expect(screen.queryByTestId('report-record-RPT-2026-0401')).toBeNull();
  });

  it('opens report details with modelled observations and returns via Back', async () => {
    const app = await renderReports();
    await fireEvent.press(screen.getByTestId('report-record-RPT-2025-0103'));
    expect(app.getPathname()).toBe('/report/RPT-2025-0103');
    const detail = screen.getByTestId('report-detail');
    expect(within(detail).getAllByText('RPT-2025-0103').length).toBeGreaterThan(0);
    expect(within(detail).getByText('SML-ET-2022-0091')).toBeOnTheScreen();
    expect(within(detail).getAllByText('Not submitted').length).toBeGreaterThan(0);
    expect(screen.getByTestId('report-compliance-observation')).toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Back' }));
    expect(app.getPathname()).toBe('/reports');
  });

  it('omits the observation section when the fixture has none', async () => {
    await renderRouter(
      { appDir: 'src/app', overrides: {} },
      { initialUrl: '/report/RPT-2026-0401' },
    );
    expect(screen.getByTestId('report-detail')).toBeOnTheScreen();
    expect(screen.queryByTestId('report-compliance-observation')).toBeNull();
  });

  it('labels data as illustrative and excludes submission and approval workflows', async () => {
    await renderReports();
    expect(screen.getByText(/Not official Ministry records/)).toBeOnTheScreen();
    for (const label of ['Submit report', 'Upload report', 'Approve', 'Reject', 'Edit report']) {
      expect(screen.queryByText(label)).toBeNull();
    }
  });
});
