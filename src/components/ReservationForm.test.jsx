import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ReservationForm from '../components/ReservationForm';

describe('ReservationForm Component', () => {
  it('should render page 1 initially', () => {
    render(<ReservationForm />);
    expect(screen.getByText('Step 1: Reservation Details')).toBeInTheDocument();
  });

  it('should show validation errors when submitting empty page 1', async () => {
    render(<ReservationForm />);
    const submitButton = screen.getByRole('button', { name: /Continue to Guest Information/i });

    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Please select a future date/i)).toBeInTheDocument();
    });
  });

  it('should advance to page 2 with valid page 1 data', async () => {
    render(<ReservationForm />);

    const dateInput = screen.getByLabelText(/Date/i);
    const timeSelect = screen.getByLabelText(/Time/i);
    const guestsSelect = screen.getByLabelText(/Number of Guests/i);
    const occasionSelect = screen.getByLabelText(/Occasion/i);

    // Set future date
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);
    const dateString = futureDate.toISOString().split('T')[0];

    fireEvent.change(dateInput, { target: { value: dateString } });
    fireEvent.change(timeSelect, { target: { value: '18:00' } });
    fireEvent.change(guestsSelect, { target: { value: '4' } });
    fireEvent.change(occasionSelect, { target: { value: 'Birthday' } });

    const submitButton = screen.getByRole('button', { name: /Continue to Guest Information/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Step 2: Guest Information')).toBeInTheDocument();
    });
  });

  it('should show validation errors when submitting empty page 2', async () => {
    render(<ReservationForm />);

    // Fill page 1
    const dateInput = screen.getByLabelText(/Date/i);
    const timeSelect = screen.getByLabelText(/Time/i);
    const guestsSelect = screen.getByLabelText(/Number of Guests/i);
    const occasionSelect = screen.getByLabelText(/Occasion/i);

    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);
    const dateString = futureDate.toISOString().split('T')[0];

    fireEvent.change(dateInput, { target: { value: dateString } });
    fireEvent.change(timeSelect, { target: { value: '18:00' } });
    fireEvent.change(guestsSelect, { target: { value: '4' } });
    fireEvent.change(occasionSelect, { target: { value: 'Birthday' } });

    const continueButton = screen.getByRole('button', { name: /Continue to Guest Information/i });
    fireEvent.click(continueButton);

    await waitFor(() => {
      expect(screen.getByText('Step 2: Guest Information')).toBeInTheDocument();
    });

    // Try to submit page 2 without filling it
    const submitButton = screen.getByRole('button', { name: /Complete Reservation/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/First name must be at least 2 characters/i)).toBeInTheDocument();
    });
  });

  it('should allow going back from page 2 to page 1', async () => {
    render(<ReservationForm />);

    // Fill and submit page 1
    const dateInput = screen.getByLabelText(/Date/i);
    const timeSelect = screen.getByLabelText(/Time/i);
    const guestsSelect = screen.getByLabelText(/Number of Guests/i);
    const occasionSelect = screen.getByLabelText(/Occasion/i);

    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);
    const dateString = futureDate.toISOString().split('T')[0];

    fireEvent.change(dateInput, { target: { value: dateString } });
    fireEvent.change(timeSelect, { target: { value: '18:00' } });
    fireEvent.change(guestsSelect, { target: { value: '4' } });
    fireEvent.change(occasionSelect, { target: { value: 'Birthday' } });

    const continueButton = screen.getByRole('button', { name: /Continue to Guest Information/i });
    fireEvent.click(continueButton);

    await waitFor(() => {
      expect(screen.getByText('Step 2: Guest Information')).toBeInTheDocument();
    });

    // Click back button
    const backButton = screen.getByRole('button', { name: /Back/i });
    fireEvent.click(backButton);

    await waitFor(() => {
      expect(screen.getByText('Step 1: Reservation Details')).toBeInTheDocument();
    });
  });

  it('should submit the form successfully with all valid data', async () => {
    render(<ReservationForm />);

    // Fill page 1
    const dateInput = screen.getByLabelText(/Date/i);
    const timeSelect = screen.getByLabelText(/Time/i);
    const guestsSelect = screen.getByLabelText(/Number of Guests/i);
    const occasionSelect = screen.getByLabelText(/Occasion/i);

    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);
    const dateString = futureDate.toISOString().split('T')[0];

    fireEvent.change(dateInput, { target: { value: dateString } });
    fireEvent.change(timeSelect, { target: { value: '18:00' } });
    fireEvent.change(guestsSelect, { target: { value: '4' } });
    fireEvent.change(occasionSelect, { target: { value: 'Birthday' } });

    let continueButton = screen.getByRole('button', { name: /Continue to Guest Information/i });
    fireEvent.click(continueButton);

    await waitFor(() => {
      expect(screen.getByText('Step 2: Guest Information')).toBeInTheDocument();
    });

    // Fill page 2
    const firstNameInput = screen.getByLabelText(/First Name/i);
    const lastNameInput = screen.getByLabelText(/Last Name/i);
    const emailInput = screen.getByLabelText(/Email/i);
    const phoneInput = screen.getByLabelText(/Phone Number/i);

    fireEvent.change(firstNameInput, { target: { value: 'John' } });
    fireEvent.change(lastNameInput, { target: { value: 'Smith' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.change(phoneInput, { target: { value: '123-456-7890' } });

    const submitButton = screen.getByRole('button', { name: /Complete Reservation/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Reservation Confirmed!/i)).toBeInTheDocument();
    });
  });

  it('should clear errors when user starts typing', async () => {
    render(<ReservationForm />);

    // Try submitting with empty form
    const submitButton = screen.getByRole('button', { name: /Continue to Guest Information/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Please select a future date/i)).toBeInTheDocument();
    });

    // Start typing in date field
    const dateInput = screen.getByLabelText(/Date/i);
    fireEvent.change(dateInput, { target: { value: '2025-12-25' } });

    // Error should still be visible until form submission
    expect(screen.queryByText(/Please select a future date/i)).not.toBeInTheDocument();
  });
});
