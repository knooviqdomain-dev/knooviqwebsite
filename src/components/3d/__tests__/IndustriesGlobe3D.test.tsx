import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { IndustriesGlobe3D, CTA_INDUSTRIES } from '../IndustriesGlobe3D';

describe('IndustriesGlobe3D', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    Element.prototype.getBoundingClientRect = vi.fn(() => ({
      top: 100,
      bottom: 500,
      left: 0,
      right: 500,
      width: 500,
      height: 400,
      x: 0,
      y: 100,
      toJSON: () => {},
    }));
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  const renderGlobe = () =>
    render(
      <MemoryRouter>
        <IndustriesGlobe3D />
      </MemoryRouter>
    );

  it('auto-cycles through industries every 1.5s when visible', () => {
    renderGlobe();

    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(screen.getAllByText(CTA_INDUSTRIES[0].name).length).toBeGreaterThan(0);
    expect(screen.getByText(CTA_INDUSTRIES[0].tagline)).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(screen.getAllByText(CTA_INDUSTRIES[1].name).length).toBeGreaterThan(0);
    expect(screen.getByText(CTA_INDUSTRIES[1].tagline)).toBeInTheDocument();
  });

  it('pauses and resumes rotation with the Pause/Resume button', () => {
    renderGlobe();

    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(screen.getByText(CTA_INDUSTRIES[0].tagline)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Pause industry rotation/i }));
    expect(screen.getByRole('button', { name: /Resume industry rotation/i })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(screen.getByText(CTA_INDUSTRIES[0].tagline)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Resume industry rotation/i }));
    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(screen.getByText(CTA_INDUSTRIES[1].tagline)).toBeInTheDocument();
  });

  it('supports Next/Previous browsing and resumes auto-cycling after 3s review pause', () => {
    renderGlobe();

    fireEvent.click(screen.getByRole('button', { name: /Next industry/i }));
    expect(screen.getByText(CTA_INDUSTRIES[0].tagline)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Next industry/i }));
    expect(screen.getByText(CTA_INDUSTRIES[1].tagline)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Previous industry/i }));
    expect(screen.getByText(CTA_INDUSTRIES[0].tagline)).toBeInTheDocument();

    // After 3s review pause + 1.5s interval, auto-cycling advances to index 1
    act(() => {
      vi.advanceTimersByTime(3100);
    });
    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(screen.getByText(CTA_INDUSTRIES[1].tagline)).toBeInTheDocument();
  });
});
