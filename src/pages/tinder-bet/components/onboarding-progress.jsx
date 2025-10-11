import PropTypes from 'prop-types';
import React from 'react';

export function OnboardingProgress({ currentIndex, totalSteps }) {
  return (
    <div className="sb-TinderBet-onboardingProgress">
      <div className="sb-TinderBet-onboardingProgressDots">
        {Array.from({ length: totalSteps }).map((_, index) => (
          <div
            key={`progress-dot-${index}`}
            className={`sb-TinderBet-onboardingProgressDot ${
              index === currentIndex ? 'sb-TinderBet-onboardingProgressDot--active' : ''
            } ${index < currentIndex ? 'sb-TinderBet-onboardingProgressDot--completed' : ''}`}
          />
        ))}
      </div>
      <div className="sb-TinderBet-onboardingProgressText">
        {currentIndex + 1} / {totalSteps}
      </div>
    </div>
  );
}

OnboardingProgress.propTypes = {
  currentIndex: PropTypes.number.isRequired,
  totalSteps: PropTypes.number.isRequired,
};
