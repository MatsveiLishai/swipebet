import PropTypes from 'prop-types';
import React, { useCallback, useState } from 'react';

import { OnboardingStep2 } from './onboarding-step2';
import { OnboardingStep3 } from './onboarding-step3';
import { SettingsStep1 } from './settings-step1';

export function SettingsFlow({
  currentSlideIndex,
  selectedLeagues,
  gamblingLevel,
  betAmount,
  customAmount,
  validationError,
  balance,
  freeBetsLeft,
  onClose,
  onSetSlideIndex,
  onSetLeagues,
  onSetGamblingLevel,
  onAmountSelect,
  onCustomAmountChange,
  onCustomAmountApply,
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

  // Handler for closing from first step
  const handleCloseFromFirst = useCallback(() => {
    onClose();
  }, [onClose]);

  // Handler for completing the settings flow
  const handleCompleteSettings = useCallback(() => {
    onComplete();
  }, [onComplete]);

  return (
    <div className="sb-TinderBet-settingsFlow">
      <div className="sb-TinderBet-onboardingStepContainer">
        {activeIndex === 0 && (
          <SettingsStep1
            balance={balance}
            betAmount={betAmount}
            customAmount={customAmount}
            freeBetsLeft={freeBetsLeft}
            validationError={validationError}
            onAmountSelect={onAmountSelect}
            onClose={handleCloseFromFirst}
            onContinue={handleNextSlide}
            onCustomAmountApply={onCustomAmountApply}
            onCustomAmountChange={onCustomAmountChange}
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
            onComplete={handleCompleteSettings}
            onGamblingLevelChange={onSetGamblingLevel}
          />
        )}
      </div>
    </div>
  );
}

SettingsFlow.propTypes = {
  currentSlideIndex: PropTypes.number,
  selectedLeagues: PropTypes.arrayOf(PropTypes.string).isRequired,
  gamblingLevel: PropTypes.string.isRequired,
  betAmount: PropTypes.number,
  customAmount: PropTypes.string,
  validationError: PropTypes.string,
  balance: PropTypes.number,
  freeBetsLeft: PropTypes.number.isRequired,
  onClose: PropTypes.func.isRequired,
  onSetSlideIndex: PropTypes.func.isRequired,
  onSetLeagues: PropTypes.func.isRequired,
  onSetGamblingLevel: PropTypes.func.isRequired,
  onAmountSelect: PropTypes.func.isRequired,
  onCustomAmountChange: PropTypes.func.isRequired,
  onCustomAmountApply: PropTypes.func.isRequired,
  onComplete: PropTypes.func.isRequired,
};

SettingsFlow.defaultProps = {
  currentSlideIndex: 0,
  betAmount: null,
  customAmount: '',
  validationError: null,
  balance: null,
};
