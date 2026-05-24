// Form validation utilities
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

export const validateDate = (dateString) => {
  const selectedDate = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return selectedDate >= today;
};

export const validateTime = (time) => {
  return time && time.length === 5 && /^\d{2}:\d{2}$/.test(time);
};

export const validateGuests = (guests) => {
  const num = parseInt(guests);
  return !isNaN(num) && num > 0 && num <= 20;
};

export const validateFirstName = (name) => {
  return name.trim().length >= 2;
};

export const validateLastName = (name) => {
  return name.trim().length >= 2;
};

export const validateOccasion = (occasion) => {
  return occasion && occasion.length > 0;
};

export const validateForm = (formData, page = 1) => {
  const errors = {};

  if (page === 1) {
    // First page validation
    if (!validateDate(formData.date)) {
      errors.date = 'Please select a future date';
    }

    if (!validateTime(formData.time)) {
      errors.time = 'Please select a valid time';
    }

    if (!validateGuests(formData.guests)) {
      errors.guests = 'Please select 1-20 guests';
    }

    if (!validateOccasion(formData.occasion)) {
      errors.occasion = 'Please select an occasion';
    }
  } else if (page === 2) {
    // Second page validation
    if (!validateFirstName(formData.firstName)) {
      errors.firstName = 'First name must be at least 2 characters';
    }

    if (!validateLastName(formData.lastName)) {
      errors.lastName = 'Last name must be at least 2 characters';
    }

    if (!validateEmail(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!validatePhone(formData.phone)) {
      errors.phone = 'Please enter a valid phone number';
    }
  }

  return errors;
};
