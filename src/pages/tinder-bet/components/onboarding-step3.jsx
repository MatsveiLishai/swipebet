import PropTypes from 'prop-types';
import React, { useCallback, useState } from 'react';

import { GAMBLING_LEVELS } from '../hooks/use-tinder-bet-onboarding';

import { OnboardingAnimatedButtons } from './onboarding-animated-buttons';

const GAMBLING_LEVEL_OPTIONS = [
  {
    id: GAMBLING_LEVELS.CASUAL,
    label: 'Casual',
    description: 'Low risk bets',
    oddsRange: 'Odds up to 1.5',
    icon: '🌱',
  },
  {
    id: GAMBLING_LEVELS.REGULAR,
    label: 'Regular',
    description: 'Medium risk bets',
    oddsRange: 'Odds up to 2.5',
    icon: '⚡',
  },
  {
    id: GAMBLING_LEVELS.PRO,
    label: 'Pro',
    description: 'High risk bets',
    oddsRange: 'Odds 2.5 and above',
    icon: '🔥',
  },
];

export function OnboardingStep3({ gamblingLevel, onGamblingLevelChange, onComplete, onBack }) {
  const [localLevel, setLocalLevel] = useState(gamblingLevel || GAMBLING_LEVELS.REGULAR);

  // Use another sports video as background
  const videoUrl =
    'https://www.youtube.com/embed/jY174_tys9o?autoplay=1&mute=1&loop=1&playlist=jY174_tys9o&controls=0&showinfo=0&rel=0&modestbranding=1';

  const handleLevelChange = useCallback(
    levelId => () => {
      setLocalLevel(levelId);
    },
    []
  );

  const handleComplete = useCallback(() => {
    onGamblingLevelChange(localLevel);
    onComplete();
  }, [localLevel, onGamblingLevelChange, onComplete]);

  const handleBack = useCallback(() => {
    onBack();
  }, [onBack]);

  return (
    <div className="sb-TinderBet-onboardingStep sb-TinderBet-onboardingStep3">
      {/* Video Background */}
      <div className="sb-TinderBet-onboardingBackground">
        <iframe
          allow="autoplay; encrypted-media"
          className="sb-TinderBet-onboardingVideo"
          frameBorder="0"
          src={videoUrl}
          title="Onboarding video"
        />
      </div>

      <div className="sb-TinderBet-onboardingContentWrapper">
        <div className="sb-TinderBet-onboardingContent">
          <h2 className="sb-TinderBet-onboardingTitle">Set Your Gambling Level</h2>

          <p className="sb-TinderBet-onboardingDescription">
            Choose your preferred risk level. This determines which bets appear in your feed.
          </p>

          <div className="sb-TinderBet-gamblingLevels">
            {GAMBLING_LEVEL_OPTIONS.map(option => (
              <label
                key={option.id}
                className={`sb-TinderBet-gamblingLevel ${
                  localLevel === option.id ? 'sb-TinderBet-gamblingLevel--selected' : ''
                }`}
                htmlFor={`level-${option.id}`}>
                <input
                  checked={localLevel === option.id}
                  className="sb-TinderBet-gamblingLevelRadio"
                  id={`level-${option.id}`}
                  name="gamblingLevel"
                  type="radio"
                  value={option.id}
                  onChange={handleLevelChange(option.id)}
                />
                <div className="sb-TinderBet-gamblingLevelContent">
                  <div className="sb-TinderBet-gamblingLevelIcon">{option.icon}</div>
                  <div className="sb-TinderBet-gamblingLevelInfo">
                    <span className="sb-TinderBet-gamblingLevelLabel">{option.label}</span>
                    <span className="sb-TinderBet-gamblingLevelDescription">{option.description}</span>
                    <span className="sb-TinderBet-gamblingLevelOdds">{option.oddsRange}</span>
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Swipe Buttons */}
        <div className="sb-TinderBet-onboardingOutcomes">
          <div className="sb-Slide__swipe-hints">
            <div className="sb-Slide__swipe-hint sb-Slide__swipe-hint--left">
              <span className="sb-Slide__swipe-arrow">←</span>
              <span className="sb-Slide__swipe-text">Swipe to go back</span>
            </div>
            <div className="sb-Slide__swipe-hint sb-Slide__swipe-hint--right">
              <span className="sb-Slide__swipe-text">Swipe to start betting</span>
              <span className="sb-Slide__swipe-arrow">→</span>
            </div>
          </div>
          <OnboardingAnimatedButtons
            primaryIcon="←"
            primaryLabel="Back"
            secondaryIcon="🚀"
            secondaryLabel="Start Betting"
            onPrimarySwipe={handleBack}
            onSecondarySwipe={handleComplete}
          />
        </div>
      </div>
    </div>
  );
}

OnboardingStep3.propTypes = {
  gamblingLevel: PropTypes.string,
  onGamblingLevelChange: PropTypes.func.isRequired,
  onComplete: PropTypes.func.isRequired,
  onBack: PropTypes.func.isRequired,
};

OnboardingStep3.defaultProps = {
  gamblingLevel: GAMBLING_LEVELS.REGULAR,
};
