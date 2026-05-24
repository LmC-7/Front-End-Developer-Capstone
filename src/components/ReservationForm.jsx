import { useState, useReducer } from 'react';
import { validateForm } from '../utils/validation';
import { timesReducer, initialTimesState } from '../utils/timesReducer';
import ReservationPage1 from './ReservationPage1';
import ReservationPage2 from './ReservationPage2';
import './ReservationForm.css';

export default function ReservationForm() {
  const [currentPage, setCurrentPage] = useState(1);
  const [timesState, timesDispatch] = useReducer(timesReducer, initialTimesState);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: '',
    occasion: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleDateChange = (newDate) => {
    setFormData((prev) => ({ ...prev, date: newDate }));
    timesDispatch({ type: 'UPDATE_TIMES', payload: newDate });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handlePage1Submit = (e) => {
    e.preventDefault();
    const newErrors = validateForm(formData, 1);

    if (Object.keys(newErrors).length === 0) {
      setErrors({});
      setCurrentPage(2);
    } else {
      setErrors(newErrors);
    }
  };

  const handlePage2Submit = (e) => {
    e.preventDefault();
    const newErrors = validateForm(formData, 2);

    if (Object.keys(newErrors).length === 0) {
      setErrors({});
      setSubmitted(true);
      // In a real app, you would send this data to a server
      console.log('Reservation submitted:', formData);
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          date: '',
          time: '',
          guests: '',
          occasion: '',
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
        });
        setCurrentPage(1);
        setSubmitted(false);
      }, 2000);
    } else {
      setErrors(newErrors);
    }
  };

  const handleGoBack = () => {
    setCurrentPage(1);
    setErrors({});
  };

  if (submitted) {
    return (
      <div className="reservation-form-container">
        <div className="success-message">
          <h2>Reservation Confirmed!</h2>
          <p>Thank you for your reservation at Little Lemon.</p>
          <p>
            We look forward to seeing you on {new Date(formData.date).toLocaleDateString()} at{' '}
            {formData.time}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="reservation-form-container">
      {currentPage === 1 ? (
        <ReservationPage1
          formData={formData}
          errors={errors}
          availableTimes={timesState.availableTimes}
          onDateChange={handleDateChange}
          onInputChange={handleInputChange}
          onSubmit={handlePage1Submit}
        />
      ) : (
        <ReservationPage2
          formData={formData}
          errors={errors}
          onInputChange={handleInputChange}
          onSubmit={handlePage2Submit}
          onGoBack={handleGoBack}
        />
      )}
    </div>
  );
}
