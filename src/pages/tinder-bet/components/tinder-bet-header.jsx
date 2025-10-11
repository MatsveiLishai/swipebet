import PropTypes from 'prop-types';
import { useCallback } from 'react';

import { IconSettings, IconClose } from '@sportsbook/common/components/icons/icon';
import { DisplayToggleButton } from './slide/DisplayToggleButton';
import { useRouter } from '@sportsbook/common/hooks/use-router';

import './tinder-bet-header.scss';

export const TinderBetHeader = ({ onSettingsClick, isContainMode, onContainModeChange, isOnboarding }) => {
  const router = useRouter();

  const handleCloseClick = useCallback(() => {
    router.push('/');
  }, [router]);

  return (
    <div className="sb-TinderBet-header">
      {!isOnboarding && (
        <>
          <div className="sb-TinderBet-header-left">
            <button
              aria-label="Settings"
              className="sb-TinderBet-header-button"
              type="button"
              onClick={onSettingsClick}>
              <IconSettings />
            </button>
            <DisplayToggleButton isContainMode={isContainMode} onToggle={onContainModeChange} />
          </div>
          <div className="sb-TinderBet-header__live-badge">
            <span className="sb-TinderBet-header__live-dot" />
            <span className="sb-TinderBet-header__live-text">LIVE</span>
          </div>
        </>
      )}
      {isOnboarding && <div />}
      <button aria-label="Close" className="sb-TinderBet-header-button" type="button" onClick={handleCloseClick}>
        <IconClose />
      </button>
    </div>
  );
};

TinderBetHeader.propTypes = {
  onSettingsClick: PropTypes.func.isRequired,
  isContainMode: PropTypes.bool.isRequired,
  onContainModeChange: PropTypes.func.isRequired,
  isOnboarding: PropTypes.bool,
};

TinderBetHeader.defaultProps = {
  isOnboarding: false,
};
