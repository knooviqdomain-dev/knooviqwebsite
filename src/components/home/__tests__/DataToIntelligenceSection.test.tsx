import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DataToIntelligenceSection } from '../DataToIntelligenceSection';

describe('DataToIntelligenceSection', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders all five pipeline stages and switches active stage on click', async () => {
    const user = userEvent.setup();
    render(<DataToIntelligenceSection />);

    expect(
      screen.getByText(/Global Edge Telemetry & Distributed Sensory Network Nodes/i)
    ).toBeInTheDocument();

    await user.click(screen.getByRole('heading', { name: 'Collect' }));

    expect(
      await screen.findByText(/Unified Data Fabrics & Real-Time Streaming Integration/i)
    ).toBeInTheDocument();
  });

  it('auto-cycles every 2 seconds and pauses for 10 seconds after manual click', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

    render(<DataToIntelligenceSection />);

    // Initially stage 01 (Connect)
    expect(
      screen.getByText(/Global Edge Telemetry & Distributed Sensory Network Nodes/i)
    ).toBeInTheDocument();

    // Advance 2s -> stage 02 (Collect)
    await act(async () => {
      vi.advanceTimersByTime(2000);
    });
    expect(
      await screen.findByText(/Unified Data Fabrics & Real-Time Streaming Integration/i)
    ).toBeInTheDocument();

    // Click stage 05 (Optimize) -> pauses auto-cycle for 10s
    await user.click(screen.getByRole('heading', { name: 'Optimize' }));
    expect(
      await screen.findByText(/Continuous Tuning & Closed-Loop Performance Optimization/i)
    ).toBeInTheDocument();

    // Advance 4s (still within 10s pause) -> stays on Optimize
    await act(async () => {
      vi.advanceTimersByTime(4000);
    });
    expect(
      screen.getByText(/Continuous Tuning & Closed-Loop Performance Optimization/i)
    ).toBeInTheDocument();

    // Advance remaining 6.1s so the 10s pause ends, then 2.1s for the next 2s cycle -> wraps to stage 01 (Connect)
    await act(async () => {
      vi.advanceTimersByTime(6100);
    });
    await act(async () => {
      vi.advanceTimersByTime(2100);
    });
    expect(
      await screen.findByText(/Global Edge Telemetry & Distributed Sensory Network Nodes/i)
    ).toBeInTheDocument();
  });
});
