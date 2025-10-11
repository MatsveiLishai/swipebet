import PropTypes from 'prop-types';
import React, { useCallback, useState } from 'react';

import { IconSport } from '../../../components/icons/icon-sports/icon-sport';

import { OnboardingAnimatedButtons } from './onboarding-animated-buttons';

// Helper function to map sport names to icon keys
const getSportIconKey = sport => {
  const sportMap = {
    Football: 'soccer',
    Basketball: 'basketball',
    'Ice Hockey': 'ice-hockey',
    Tennis: 'tennis',
    Baseball: 'baseball',
    MMA: 'mma',
  };
  return sportMap[sport] || 'soccer';
};

// Mock leagues data - in real implementation, this would come from API
const MOCK_TOP_LEAGUES = [
  { id: 'premier-league', name: 'Premier League', sport: 'Football', liveMatches: 5 },
  { id: 'la-liga', name: 'La Liga', sport: 'Football', liveMatches: 3 },
  { id: 'serie-a', name: 'Serie A', sport: 'Football', liveMatches: 4 },
  { id: 'bundesliga', name: 'Bundesliga', sport: 'Football', liveMatches: 2 },
  { id: 'nba', name: 'NBA', sport: 'Basketball', liveMatches: 6 },
  { id: 'nhl', name: 'NHL', sport: 'Ice Hockey', liveMatches: 4 },
  { id: 'atp-tour', name: 'ATP Tour', sport: 'Tennis', liveMatches: 8 },
  { id: 'champions-league', name: 'Champions League', sport: 'Football', liveMatches: 2 },
  { id: 'mlb', name: 'MLB', sport: 'Baseball', liveMatches: 7 },
  { id: 'ufc', name: 'UFC', sport: 'MMA', liveMatches: 1 },
];

export function OnboardingStep2({ selectedLeagues, onLeaguesChange, onContinue, onBack }) {
  const [localSelection, setLocalSelection] = useState(selectedLeagues || []);

  // Use a different sports video as background
  const videoUrl =
    'https://www.youtube.com/embed/jY174_tys9o?autoplay=1&mute=1&loop=1&playlist=jY174_tys9o&controls=0&showinfo=0&rel=0&modestbranding=1';

  const toggleLeague = useCallback(leagueId => {
    setLocalSelection(prev => {
      if (prev.includes(leagueId)) {
        return prev.filter(id => id !== leagueId);
      }
      return [...prev, leagueId];
    });
  }, []);

  const handleContinue = useCallback(() => {
    onLeaguesChange(localSelection);
    onContinue();
  }, [localSelection, onLeaguesChange, onContinue]);

  const handleBack = useCallback(() => {
    onBack();
  }, [onBack]);

  const handleLeagueToggle = useCallback(
    leagueId => () => {
      toggleLeague(leagueId);
    },
    [toggleLeague]
  );

  return (
    <div className="sb-TinderBet-onboardingStep sb-TinderBet-onboardingStep2">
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
          <h2 className="sb-TinderBet-onboardingTitle">Choose Your Leagues</h2>

          <p className="sb-TinderBet-onboardingDescription">
            Select the leagues you want to see in your feed. You can change this later.
          </p>

          <div className="sb-TinderBet-leaguesList">
            {MOCK_TOP_LEAGUES.map(league => (
              <button
                key={league.id}
                className={`sb-TinderBet-leagueItem ${localSelection.includes(league.id) ? 'isSelected' : ''}`}
                type="button"
                onClick={handleLeagueToggle(league.id)}>
                <IconSport
                  className="sb-TinderBet-leagueSportIcon"
                  size={24}
                  sportKey={getSportIconKey(league.sport)}
                />
                <div className="sb-TinderBet-leagueInfo">
                  <span className="sb-TinderBet-leagueName">{league.name}</span>
                </div>
                <span className="sb-TinderBet-leagueLive">{league.liveMatches} live</span>
              </button>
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
              <span className="sb-Slide__swipe-text">Swipe to continue</span>
              <span className="sb-Slide__swipe-arrow">→</span>
            </div>
          </div>
          <OnboardingAnimatedButtons
            primaryIcon="←"
            primaryLabel="Back"
            secondaryIcon="→"
            secondaryLabel="Continue"
            onPrimarySwipe={handleBack}
            onSecondarySwipe={handleContinue}
          />
        </div>
      </div>
    </div>
  );
}

OnboardingStep2.propTypes = {
  selectedLeagues: PropTypes.arrayOf(PropTypes.string),
  onLeaguesChange: PropTypes.func.isRequired,
  onContinue: PropTypes.func.isRequired,
  onBack: PropTypes.func.isRequired,
};

OnboardingStep2.defaultProps = {
  selectedLeagues: [],
};
