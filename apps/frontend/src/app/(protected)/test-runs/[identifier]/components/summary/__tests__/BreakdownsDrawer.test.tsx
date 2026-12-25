import React from 'react';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@/test-utils';
import '@testing-library/jest-dom';
import BreakdownsDrawer from '../BreakdownsDrawer';

const mockGetInsightsQuery = jest.fn();
jest.mock('@/utils/api-client/client-factory', () => ({
  ApiClientFactory: jest.fn(() => ({
    getInsightsClient: () => ({ getInsightsQuery: mockGetInsightsQuery }),
  })),
}));

describe('BreakdownsDrawer', () => {
  it('lists a topic with nothing judged last, with no rate and no band', async () => {
    mockGetInsightsQuery.mockResolvedValue({
      categories: { rows: [] },
      topics: {
        rows: [
          { topic: 'Pending', passed: 0, failed: 0, pass_rate: null },
          { topic: 'Refunds', passed: 4, failed: 1, pass_rate: 80 },
          { topic: 'Claims', passed: 0, failed: 2, pass_rate: 0 },
        ],
      },
    });
    render(<BreakdownsDrawer testRunId="run-1" />);

    await userEvent.click(screen.getByRole('button', { name: 'Breakdowns' }));

    const names = await screen.findAllByTitle(/Pending|Refunds|Claims/);
    expect(names.map(el => el.textContent)).toEqual([
      'Claims',
      'Refunds',
      'Pending',
    ]);
    expect(names[0].parentElement).toHaveTextContent('0.0%');
    expect(names[2].parentElement).toHaveTextContent(/^Pending0 tests--$/);
  });
});
