import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import InsightsSummaryBar from '../InsightsSummaryBar';

describe('InsightsSummaryBar', () => {
  it('shows test results wording', () => {
    render(
      <InsightsSummaryBar
        summary={{ total: 20, passed: 10, failed: 10, pass_rate: 50 }}
        endpointName="Insurance Chatbot"
      />
    );

    expect(screen.getByText(/50\.0%/)).toBeInTheDocument();
    expect(
      screen.getByText(
        /\(10\/20 test results passed, 10\/20 failed\) · Insurance Chatbot/
      )
    ).toBeInTheDocument();
  });

  it('says there is no data, not 0%, when nothing was judged', () => {
    render(
      <InsightsSummaryBar
        summary={{ total: 0, passed: 0, failed: 0, pass_rate: null }}
      />
    );

    expect(screen.getByText('No data')).toBeInTheDocument();
    expect(screen.queryByText(/%/)).not.toBeInTheDocument();
    expect(
      screen.getByRole('progressbar', { name: 'Pass rate' })
    ).toHaveAttribute('aria-valuetext', 'No data');
  });

  it('keeps 0% when everything judged failed', () => {
    render(
      <InsightsSummaryBar
        summary={{ total: 3, passed: 0, failed: 3, pass_rate: 0 }}
      />
    );

    expect(screen.getByText('0.0%')).toBeInTheDocument();
  });

  it('omits the failed clause when nothing failed', () => {
    render(
      <InsightsSummaryBar
        summary={{ total: 10, passed: 10, failed: 0, pass_rate: 100 }}
      />
    );

    expect(
      screen.getByText(/\(10\/10 test results passed\)/)
    ).toBeInTheDocument();
    expect(screen.queryByText(/failed/)).not.toBeInTheDocument();
  });
});
