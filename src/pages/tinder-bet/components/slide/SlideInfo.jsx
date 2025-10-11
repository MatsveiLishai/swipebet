import PropTypes from 'prop-types';
import React from 'react';

import './SlideInfo.scss';

const SlideInfo = ({ event }) => {
  return (
    <div className="sb-SlideInfo">
      <div className="sb-SlideInfo__header">
        <div className="sb-SlideInfo__league">{event.league}</div>
      </div>
      <div className="sb-SlideInfo__teams">
        <div className="sb-SlideInfo__team sb-SlideInfo__team--home">
          <span className="sb-SlideInfo__team-name">{event.teams.home.name}</span>
        </div>
        <div className="sb-SlideInfo__score-container">
          <div className="sb-SlideInfo__score">{event.score || '0 : 0'}</div>
        </div>
        <div className="sb-SlideInfo__team sb-SlideInfo__team--away">
          <span className="sb-SlideInfo__team-name">{event.teams.away.name}</span>
        </div>
      </div>
    </div>
  );
};

SlideInfo.propTypes = {
  event: PropTypes.shape({
    type: PropTypes.string.isRequired,
    league: PropTypes.string.isRequired,
    teams: PropTypes.shape({
      home: PropTypes.shape({
        name: PropTypes.string.isRequired,
        id: PropTypes.number.isRequired,
      }).isRequired,
      away: PropTypes.shape({
        name: PropTypes.string.isRequired,
        id: PropTypes.number.isRequired,
      }).isRequired,
    }).isRequired,
    start_time: PropTypes.string.isRequired,
    score: PropTypes.string,
  }).isRequired,
};

export { SlideInfo };
