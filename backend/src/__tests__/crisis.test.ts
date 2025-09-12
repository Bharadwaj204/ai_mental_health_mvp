import { detectCrisis } from '../utils/crisis';

describe('detectCrisis', () => {
  it('should detect crisis keywords', () => {
    expect(detectCrisis('I want to kill myself')).toBe(true);
    expect(detectCrisis('I feel hopeless')).toBe(true);
    expect(detectCrisis('I am happy today')).toBe(false);
  });
});
