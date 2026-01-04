import React from 'react';
import { render, screen } from '@testing-library/react';
import ControlPanel from '@/components/ControlPanel';

// Mock React Flow to avoid issues
jest.mock('reactflow', () => ({
    __esModule: true,
    default: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
    Handle: () => null,
    Position: { Top: 'top', Bottom: 'bottom' },
    Background: () => null,
    Controls: () => null,
    MiniMap: () => null,
}));

describe('ControlPanel', () => {
    const mockProps = {
        onSave: jest.fn(),
        onLoad: jest.fn(),
        onExport: jest.fn(),
        saveStatus: 'idle' as const,
        loadStatus: 'idle' as const,
    };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should render all control buttons', () => {
        render(<ControlPanel {...mockProps} />);

        expect(screen.getByText('Save')).toBeInTheDocument();
        expect(screen.getByText('Load')).toBeInTheDocument();
        expect(screen.getByText('Export JSON')).toBeInTheDocument();
    });

    it('should show "Saved!" when saveStatus is saved', () => {
        render(<ControlPanel {...mockProps} saveStatus="saved" />);

        expect(screen.getByText('Saved!')).toBeInTheDocument();
    });

    it('should show "Loaded!" when loadStatus is loaded', () => {
        render(<ControlPanel {...mockProps} loadStatus="loaded" />);

        expect(screen.getByText('Loaded!')).toBeInTheDocument();
    });

    it('should show "No Data" when loadStatus is not-found', () => {
        render(<ControlPanel {...mockProps} loadStatus="not-found" />);

        expect(screen.getByText('No Data')).toBeInTheDocument();
    });

    it('should call onSave when Save button is clicked', () => {
        render(<ControlPanel {...mockProps} />);

        screen.getByText('Save').click();

        expect(mockProps.onSave).toHaveBeenCalledTimes(1);
    });

    it('should call onLoad when Load button is clicked', () => {
        render(<ControlPanel {...mockProps} />);

        screen.getByText('Load').click();

        expect(mockProps.onLoad).toHaveBeenCalledTimes(1);
    });

    it('should call onExport when Export JSON button is clicked', () => {
        render(<ControlPanel {...mockProps} />);

        screen.getByText('Export JSON').click();

        expect(mockProps.onExport).toHaveBeenCalledTimes(1);
    });
});
