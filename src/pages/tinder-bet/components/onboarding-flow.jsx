import PropTypes from 'prop-types';
import React, { useCallback, useState } from 'react';

import { ONBOARDING_STEPS } from '../hooks/use-tinder-bet-onboarding';

import { OnboardingStep1 } from './onboarding-step1';
import { OnboardingStep2 } from './onboarding-step2';
import { OnboardingStep3 } from './onboarding-step3';

export function OnboardingFlow({
  currentStep,
  currentSlideIndex,
  selectedLeagues,
  gamblingLevel,
  freeBetsLeft,
  onSkipCustomization,
  onSetSlideIndex,
  onSetLeagues,
  onSetGamblingLevel,
  onComplete,
}) {
  const [activeIndex, setActiveIndex] = useState(currentSlideIndex || 0);

  // Handler to move to next slide
  const handleNextSlide = useCallback(() => {
    const newIndex = activeIndex + 1;
    setActiveIndex(newIndex);
    onSetSlideIndex(newIndex);
  }, [activeIndex, onSetSlideIndex]);

  // Handler to move to previous slide
  const handlePrevSlide = useCallback(() => {
    const newIndex = Math.max(0, activeIndex - 1);
    setActiveIndex(newIndex);
    onSetSlideIndex(newIndex);
  }, [activeIndex, onSetSlideIndex]);

  if (currentStep === ONBOARDING_STEPS.COMPLETED) {
    return null;
  }

  return (
    <div className="sb-TinderBet-onboardingFlow">
      <div className="sb-TinderBet-onboardingStepContainer">
        {activeIndex === 0 && (
          <OnboardingStep1
            freeBetsLeft={freeBetsLeft}
            onCustomizeFeed={handleNextSlide}
            onMakeBet={onSkipCustomization}
          />
        )}

        {activeIndex === 1 && (
          <OnboardingStep2
            selectedLeagues={selectedLeagues}
            onBack={handlePrevSlide}
            onContinue={handleNextSlide}
            onLeaguesChange={onSetLeagues}
          />
        )}

        {activeIndex === 2 && (
          <OnboardingStep3
            gamblingLevel={gamblingLevel}
            onBack={handlePrevSlide}
            onComplete={onComplete}
            onGamblingLevelChange={onSetGamblingLevel}
          />
        )}
      </div>
    </div>
  );
}

OnboardingFlow.propTypes = {
  currentStep: PropTypes.string.isRequired,
  currentSlideIndex: PropTypes.number,
  selectedLeagues: PropTypes.arrayOf(PropTypes.string).isRequired,
  gamblingLevel: PropTypes.string.isRequired,
  freeBetsLeft: PropTypes.number.isRequired,
  onSkipCustomization: PropTypes.func.isRequired,
  onSetSlideIndex: PropTypes.func.isRequired,
  onSetLeagues: PropTypes.func.isRequired,
  onSetGamblingLevel: PropTypes.func.isRequired,
  onComplete: PropTypes.func.isRequired,
};

OnboardingFlow.defaultProps = {
  currentSlideIndex: 0,
};
