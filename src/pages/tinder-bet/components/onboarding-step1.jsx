import PropTypes from 'prop-types';
import React from 'react';

import { OnboardingAnimatedButtons } from './onboarding-animated-buttons';

export function OnboardingStep1({ onMakeBet, onCustomizeFeed, freeBetsLeft }) {
  // Use a sports video as background
  const videoUrl =
    'https://www.youtube.com/embed/jY174_tys9o?autoplay=1&mute=1&loop=1&playlist=jY174_tys9o&controls=0&showinfo=0&rel=0&modestbranding=1';

  return (
    <div className="sb-TinderBet-onboardingStep sb-TinderBet-onboardingStep1">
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
          <div className="sb-TinderBet-onboardingIcon">🎁</div>

          <h2 className="sb-TinderBet-onboardingTitle">Welcome to Tinder Bet!</h2>

          <p className="sb-TinderBet-onboardingDescription">
            Get started with <strong>{freeBetsLeft} FREE BETS</strong> to try our new swipeable betting experience.
          </p>

          <p className="sb-TinderBet-onboardingSubtext">
            Swipe left to skip setup, or swipe right to customize your feed!
          </p>
        </div>

        {/* Swipe Buttons */}
        <div className="sb-TinderBet-onboardingOutcomes">
          <div className="sb-Slide__swipe-hints">
            <div className="sb-Slide__swipe-hint sb-Slide__swipe-hint--left">
              <span className="sb-Slide__swipe-arrow">←</span>
              <span className="sb-Slide__swipe-text">Swipe to skip</span>
            </div>
            <div className="sb-Slide__swipe-hint sb-Slide__swipe-hint--right">
              <span className="sb-Slide__swipe-text">Swipe to customize</span>
              <span className="sb-Slide__swipe-arrow">→</span>
            </div>
          </div>
          <OnboardingAnimatedButtons
            primaryIcon="⏩"
            primaryLabel="Start Betting Now"
            secondaryIcon="⚙️"
            secondaryLabel="Customize Feed"
            onPrimarySwipe={onMakeBet}
            onSecondarySwipe={onCustomizeFeed}
          />
        </div>
      </div>
    </div>
  );
}

OnboardingStep1.propTypes = {
  onMakeBet: PropTypes.func.isRequired,
  onCustomizeFeed: PropTypes.func.isRequired,
  freeBetsLeft: PropTypes.number.isRequired,
};
