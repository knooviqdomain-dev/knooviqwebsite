import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { IntelligentErpSection } from '../IntelligentErpSection';

describe('IntelligentErpSection', () => {
  it('renders all five intelligent ERP modules and their status tags', () => {
    render(<IntelligentErpSection />);

    const expectedModules = [
      'Facility Management',
      'Asset Tracking',
      'Predictive Maintenance',
      'Workforce Management',
      'Executive Analytics',
    ];

    for (const title of expectedModules) {
      expect(screen.getByText(title)).toBeInTheDocument();
    }

    expect(screen.getByText('SAP RE-FX SYNC')).toBeInTheDocument();
    expect(screen.getByText('RFID & BLE MESH')).toBeInTheDocument();
    expect(screen.getByText('ISO 55001 READY')).toBeInTheDocument();
    expect(screen.getByText('FIORI OFFLINE-FIRST')).toBeInTheDocument();
    expect(screen.getByText('SAP DATASPHERE')).toBeInTheDocument();
  });
});
