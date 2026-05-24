export default function ReservationPage1({
  formData,
  errors,
  availableTimes,
  onDateChange,
  onInputChange,
  onSubmit,
}) {
  const occasions = ['Birthday', 'Anniversary', 'Engagement', 'Business', 'Other'];

  // Get today's date in YYYY-MM-DD format for the min attribute
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="reservation-page">
      <h2>Step 1: Reservation Details</h2>
      <form onSubmit={onSubmit} className="reservation-form" role="form">
        {/* Date Field */}
        <div className="form-group">
          <label htmlFor="date">
            Date <span className="required">*</span>
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={(e) => {
              onInputChange(e);
              onDateChange(e.target.value);
            }}
            min={today}
            required
            aria-describedby={errors.date ? 'date-error' : undefined}
            aria-invalid={errors.date ? 'true' : 'false'}
          />
          {errors.date && (
            <span className="error-message" id="date-error">
              {errors.date}
            </span>
          )}
        </div>

        {/* Time Field */}
        <div className="form-group">
          <label htmlFor="time">
            Time <span className="required">*</span>
          </label>
          <select
            id="time"
            name="time"
            value={formData.time}
            onChange={onInputChange}
            required
            aria-describedby={errors.time ? 'time-error' : undefined}
            aria-invalid={errors.time ? 'true' : 'false'}
          >
            <option value="">Select a time</option>
            {availableTimes.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
          {errors.time && (
            <span className="error-message" id="time-error">
              {errors.time}
            </span>
          )}
        </div>

        {/* Number of Guests */}
        <div className="form-group">
          <label htmlFor="guests">
            Number of Guests <span className="required">*</span>
          </label>
          <select
            id="guests"
            name="guests"
            value={formData.guests}
            onChange={onInputChange}
            required
            aria-describedby={errors.guests ? 'guests-error' : undefined}
            aria-invalid={errors.guests ? 'true' : 'false'}
          >
            <option value="">Select number of guests</option>
            {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>
          {errors.guests && (
            <span className="error-message" id="guests-error">
              {errors.guests}
            </span>
          )}
        </div>

        {/* Occasion */}
        <div className="form-group">
          <label htmlFor="occasion">
            Occasion <span className="required">*</span>
          </label>
          <select
            id="occasion"
            name="occasion"
            value={formData.occasion}
            onChange={onInputChange}
            required
            aria-describedby={errors.occasion ? 'occasion-error' : undefined}
            aria-invalid={errors.occasion ? 'true' : 'false'}
          >
            <option value="">Select an occasion</option>
            {occasions.map((occasion) => (
              <option key={occasion} value={occasion}>
                {occasion}
              </option>
            ))}
          </select>
          {errors.occasion && (
            <span className="error-message" id="occasion-error">
              {errors.occasion}
            </span>
          )}
        </div>

        {/* Submit Button */}
        <button type="submit" className="btn-primary">
          Continue to Guest Information
        </button>
      </form>
    </div>
  );
}
