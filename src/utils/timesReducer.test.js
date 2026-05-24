import { describe, it, expect } from 'vitest';
import { timesReducer, initialTimesState, generateAvailableTimes } from '../utils/timesReducer';

describe('Times Reducer', () => {
  describe('generateAvailableTimes', () => {
    it('should generate available times without date parameter', () => {
      const times = generateAvailableTimes();
      expect(Array.isArray(times)).toBe(true);
      expect(times.length).toBeGreaterThan(0);
      expect(times[0]).toBe('17:00');
    });

    it('should return times in correct format', () => {
      const times = generateAvailableTimes();
      times.forEach((time) => {
        expect(/^\d{2}:\d{2}$/.test(time)).toBe(true);
      });
    });

    it('should modify times for specific dates (e.g., Mondays)', () => {
      // Create a Monday date
      const monday = new Date('2024-01-08'); // This is a Monday
      const mondayString = monday.toISOString().split('T')[0];

      const times = generateAvailableTimes(mondayString);
      // Monday should have fewer times (17:00 and 17:30 removed)
      expect(times.length).toBeLessThan(generateAvailableTimes().length);
    });
  });

  describe('timesReducer', () => {
    it('should return initial state', () => {
      const state = initialTimesState;
      expect(state.availableTimes).toBeDefined();
      expect(Array.isArray(state.availableTimes)).toBe(true);
    });

    it('should handle UPDATE_TIMES action', () => {
      const newState = timesReducer(initialTimesState, {
        type: 'UPDATE_TIMES',
        payload: '2024-01-10',
      });

      expect(newState.availableTimes).toBeDefined();
      expect(Array.isArray(newState.availableTimes)).toBe(true);
    });

    it('should handle RESET_TIMES action', () => {
      const modifiedState = timesReducer(initialTimesState, {
        type: 'UPDATE_TIMES',
        payload: '2024-01-08',
      });

      const resetState = timesReducer(modifiedState, {
        type: 'RESET_TIMES',
      });

      expect(resetState.availableTimes).toBeDefined();
    });

    it('should return current state for unknown action', () => {
      const newState = timesReducer(initialTimesState, {
        type: 'UNKNOWN_ACTION',
      });

      expect(newState).toEqual(initialTimesState);
    });
  });
});
