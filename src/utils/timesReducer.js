// Times reducer for managing available reservation times
export const initialTimesState = {
  availableTimes: generateAvailableTimes(),
};

export function timesReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_TIMES':
      return {
        ...state,
        availableTimes: generateAvailableTimes(action.payload),
      };
    case 'RESET_TIMES':
      return {
        ...state,
        availableTimes: generateAvailableTimes(),
      };
    default:
      return state;
  }
}

export function generateAvailableTimes(date = null) {
  // In a real application, you would fetch available times from a server
  // For now, we'll generate some default times
  const times = [
    '17:00',
    '17:30',
    '18:00',
    '18:30',
    '19:00',
    '19:30',
    '20:00',
    '20:30',
    '21:00',
    '21:30',
  ];

  // Simulate unavailable times for specific dates (you can customize this)
  if (date) {
    const dateObj = new Date(date);
    const dayOfWeek = dateObj.getDay();

    // Example: Remove some times on Mondays
    if (dayOfWeek === 1) {
      return times.filter((time) => time !== '17:00' && time !== '17:30');
    }
  }

  return times;
}
