import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import AddressSearch from '../AddressSearch';

// Mock fetch globally
global.fetch = jest.fn();

describe('AddressSearch', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  it('renders search input', () => {
    render(<AddressSearch />);
    expect(screen.getByLabelText('Address search')).toBeInTheDocument();
  });

  it('shows hint message when query is less than 3 characters', () => {
    render(<AddressSearch />);
    const input = screen.getByLabelText('Address search');
    fireEvent.change(input, { target: { value: 'ab' } });
    expect(screen.getByText('Type at least 3 characters to search')).toBeInTheDocument();
  });

  it('performs search when query is 3 or more characters', async () => {
    const mockResults = [
      {
        street: 'Test Street 1',
        postNumber: 1234,
        city: 'OSLO',
        municipality: 'Oslo',
        county: 'Oslo'
      }
    ];

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockResults,
    });

    render(<AddressSearch />);
    const input = screen.getByLabelText('Address search');
    fireEvent.change(input, { target: { value: 'test' } });

    await waitFor(() => {
      expect(fetch).toHaveBeenCalled();
    });

    await waitFor(() => {
      expect(screen.getByText('Test Street 1')).toBeInTheDocument();
    });
  });

  it('displays error message on fetch failure', async () => {
    fetch.mockRejectedValueOnce(new Error('Network error'));

    render(<AddressSearch />);
    const input = screen.getByLabelText('Address search');
    fireEvent.change(input, { target: { value: 'test' } });

    await waitFor(() => {
      expect(screen.getByText(/Failed to search addresses/i)).toBeInTheDocument();
    });
  });

  it('handles result click', async () => {
    const mockResults = [
      {
        street: 'Test Street 1',
        postNumber: 1234,
        city: 'OSLO',
        municipality: 'Oslo',
        county: 'Oslo'
      }
    ];

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockResults,
    });

    render(<AddressSearch />);
    const input = screen.getByLabelText('Address search');
    fireEvent.change(input, { target: { value: 'test' } });

    await waitFor(() => {
      expect(screen.getByText('Test Street 1')).toBeInTheDocument();
    });

    const resultItem = screen.getByText('Test Street 1').closest('.result-item');
    fireEvent.click(resultItem);

    expect(input.value).toBe('Test Street 1, 1234 OSLO');
  });

  it('shows no results message when search returns empty array', async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    });

    render(<AddressSearch />);
    const input = screen.getByLabelText('Address search');
    fireEvent.change(input, { target: { value: 'xyz123' } });

    await waitFor(() => {
      expect(screen.getByText('No addresses found')).toBeInTheDocument();
    });
  });
});
