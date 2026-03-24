import React from 'react';

const LevelProgressBar = ({ currentPoints, level, nextLevelThreshold }) => {
  const progressPercentage = Math.min((currentPoints / nextLevelThreshold) * 100, 100);
  const pointsToNext = nextLevelThreshold - currentPoints;

  const getLevelColor = (level) => {
    switch (level) {
      case 'Bronze': return '#CD7F32';
      case 'Silver': return '#C0C0C0';
      case 'Gold': return '#FFD700';
      case 'Platinum': return '#E5E4E2';
      default: return '#CD7F32';
    }
  };

  const getLevelGradient = (level) => {
    switch (level) {
      case 'Bronze': return 'linear-gradient(135deg, #CD7F32, #B8860B)';
      case 'Silver': return 'linear-gradient(135deg, #C0C0C0, #A8A8A8)';
      case 'Gold': return 'linear-gradient(135deg, #FFD700, #FFA500)';
      case 'Platinum': return 'linear-gradient(135deg, #E5E4E2, #C0C0C0)';
      default: return 'linear-gradient(135deg, #CD7F32, #B8860B)';
    }
  };

  return (
    <div className="level-progress-container">
      <div className="level-badge" style={{ background: getLevelGradient(level) }}>
        <span className="level-icon">
          {level === 'Bronze' && '🥉'}
          {level === 'Silver' && '🥈'}
          {level === 'Gold' && '🥇'}
          {level === 'Platinum' && '💎'}
        </span>
        <span className="level-name">{level}</span>
      </div>
      
      <div className="progress-section">
        <div className="progress-header">
          <span className="current-points">{currentPoints} pts</span>
          <span className="next-level">Next: {nextLevelThreshold} pts</span>
        </div>
        
        <div className="progress-bar-container">
          <div 
            className="progress-bar"
            style={{ 
              background: `linear-gradient(90deg, ${getLevelColor(level)} ${progressPercentage}%, #E5E5E5 ${progressPercentage}%)`
            }}
          >
            <div className="progress-fill" style={{ width: `${progressPercentage}%` }} />
          </div>
        </div>
        
        <div className="progress-footer">
          {pointsToNext > 0 ? (
            <span className="points-to-next">
              {pointsToNext} pts to {level === 'Bronze' ? 'Silver' : level === 'Silver' ? 'Gold' : level === 'Gold' ? 'Platinum' : 'Max Level'}
            </span>
          ) : (
            <span className="max-level">🎉 Max Level Achieved!</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default LevelProgressBar;
