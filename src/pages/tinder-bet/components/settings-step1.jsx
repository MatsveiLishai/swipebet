import PropTypes from 'prop-types';
import React, { useCallback } from 'react';

import { PREDEFINED_AMOUNTS } from '../hooks/use-bet-amount';

import { OnboardingAnimatedButtons } from './onboarding-animated-buttons';

export function SettingsStep1({
  betAmount,
  customAmount,
  validationError,
  balance,
  freeBetsLeft,
  onAmountSelect,
  onCustomAmountChange,
  onCustomAmountApply,
  onClose,
  onContinue,
}) {
  // Use a sports video as background
  const videoUrl =
    'https://www.youtube.com/embed/jY174_tys9o?autoplay=1&mute=1&loop=1&playlist=jY174_tys9o&controls=0&showinfo=0&rel=0&modestbranding=1';

  const handlePredefinedClick = useCallback(
    value => () => {
      onAmountSelect(value);
    },
    [onAmountSelect]
  );

  const handleCustomChange = useCallback(
    e => {
      onCustomAmountChange(e.target.value);
    },
    [onCustomAmountChange]
  );

  const handleCustomKeyDown = useCallback(
    e => {
      if (e.key === 'Enter') {
        onCustomAmountApply();
      }
    },
    [onCustomAmountApply]
  );

  return (
    <div className="sb-TinderBet-onboardingStep sb-TinderBet-settingsStep1">
      {/* Video Background */}
      <div className="sb-TinderBet-onboardingBackground">
        <iframe
          allow="autoplay; encrypted-media"
          className="sb-TinderBet-onboardingVideo"
          frameBorder="0"
          src={videoUrl}
          title="Settings video"
        />
      </div>

      <div className="sb-TinderBet-onboardingContentWrapper">
        <div className="sb-TinderBet-onboardingContent">
          <div className="sb-TinderBet-onboardingIcon">💰</div>

          <h2 className="sb-TinderBet-onboardingTitle">Set Your Bet Amount</h2>

          <p className="sb-TinderBet-onboardingDescription">
            Choose your default bet amount for quick betting. You can always change it later.
          </p>

          {freeBetsLeft > 0 && (
            <div className="sb-TinderBet-freeBetsInfo">
              <span className="sb-TinderBet-freeBetsIcon">🎁</span>
              <span className="sb-TinderBet-freeBetsText">
                {freeBetsLeft} free {freeBetsLeft === 1 ? 'bet' : 'bets'} remaining
              </span>
            </div>
          )}

          <div className="sb-TinderBet-amountSection">
            <div className="sb-TinderBet-amountHeader">
              {balance !== null && balance !== undefined && (
                <span className="sb-TinderBet-balance">Balance: {balance}</span>
              )}
            </div>

            <div className="sb-TinderBet-predefinedAmounts">
              {PREDEFINED_AMOUNTS.map(value => (
                <button
                  key={value}
                  className={`sb-TinderBet-amountButton ${
                    betAmount === value ? 'sb-TinderBet-amountButton--selected' : ''
                  }`}
                  type="button"
                  onClick={handlePredefinedClick(value)}>
                  {value}
                </button>
              ))}
            </div>

            <div className="sb-TinderBet-customAmountWrapper">
              <input
                className="sb-TinderBet-customAmountInput"
                id="bet-amount"
                placeholder="Custom amount"
                type="number"
                value={customAmount}
                onChange={handleCustomChange}
                onKeyDown={handleCustomKeyDown}
              />
              <button
                className="sb-TinderBet-button sb-TinderBet-button--small"
                type="button"
                onClick={onCustomAmountApply}>
                Apply
              </button>
            </div>

            {validationError && <div className="sb-TinderBet-validationError">{validationError}</div>}

            {betAmount !== null && <div className="sb-TinderBet-selectedAmount">Selected: {betAmount}</div>}
          </div>
        </div>

        {/* Swipe Buttons */}
        <div className="sb-TinderBet-onboardingOutcomes">
          <div className="sb-Slide__swipe-hints">
            <div className="sb-Slide__swipe-hint sb-Slide__swipe-hint--left">
              <span className="sb-Slide__swipe-arrow">←</span>
              <span className="sb-Slide__swipe-text">Swipe to close</span>
            </div>
            <div className="sb-Slide__swipe-hint sb-Slide__swipe-hint--right">
              <span className="sb-Slide__swipe-text">Swipe to continue</span>
              <span className="sb-Slide__swipe-arrow">→</span>
            </div>
          </div>
          <OnboardingAnimatedButtons
            primaryIcon="✕"
            primaryLabel="Close"
            secondaryIcon="→"
            secondaryLabel="Continue"
            onPrimarySwipe={onClose}
            onSecondarySwipe={onContinue}
          />
        </div>
      </div>
    </div>
  );
}

SettingsStep1.propTypes = {
  betAmount: PropTypes.number,
  customAmount: PropTypes.string,
  validationError: PropTypes.string,
  balance: PropTypes.number,
  freeBetsLeft: PropTypes.number.isRequired,
  onAmountSelect: PropTypes.func.isRequired,
  onCustomAmountChange: PropTypes.func.isRequired,
  onCustomAmountApply: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  onContinue: PropTypes.func.isRequired,
};

SettingsStep1.defaultProps = {
  betAmount: null,
  customAmount: '',
  validationError: null,
  balance: null,
};
