export default function ReservationPage2({ formData, errors, onInputChange, onSubmit, onGoBack }) {
  return (
    <div className="reservation-page">
      <h2>Step 2: Guest Information</h2>
      <form onSubmit={onSubmit} className="reservation-form" role="form">
        {/* First Name */}
        <div className="form-group">
          <label htmlFor="firstName">
            First Name <span className="required">*</span>
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={onInputChange}
            placeholder="Enter your first name"
            required
            aria-describedby={errors.firstName ? 'firstName-error' : undefined}
            aria-invalid={errors.firstName ? 'true' : 'false'}
          />
          {errors.firstName && (
            <span className="error-message" id="firstName-error">
              {errors.firstName}
            </span>
          )}
        </div>

        {/* Last Name */}
        <div className="form-group">
          <label htmlFor="lastName">
            Last Name <span className="required">*</span>
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={onInputChange}
            placeholder="Enter your last name"
            required
            aria-describedby={errors.lastName ? 'lastName-error' : undefined}
            aria-invalid={errors.lastName ? 'true' : 'false'}
          />
          {errors.lastName && (
            <span className="error-message" id="lastName-error">
              {errors.lastName}
            </span>
          )}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="email">
            Email <span className="required">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={onInputChange}
            placeholder="Enter your email address"
            required
            aria-describedby={errors.email ? 'email-error' : undefined}
            aria-invalid={errors.email ? 'true' : 'false'}
          />
          {errors.email && (
            <span className="error-message" id="email-error">
              {errors.email}
            </span>
          )}
        </div>

        {/* Phone */}
        <div className="form-group">
          <label htmlFor="phone">
            Phone Number <span className="required">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={onInputChange}
            placeholder="Enter your phone number"
            required
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            aria-invalid={errors.phone ? 'true' : 'false'}
          />
          {errors.phone && (
            <span className="error-message" id="phone-error">
              {errors.phone}
            </span>
          )}
        </div>

        {/* Form Actions */}
        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={onGoBack}>
            Back
          </button>
          <button type="submit" className="btn-primary">
            Complete Reservation
          </button>
        </div>
      </form>
    </div>
  );
}
