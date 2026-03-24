import React from 'react';

const LeaderboardCard = ({ user, rank, isCurrentUser = false }) => {
  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `#${rank}`;
    }
  };

  const getRankClass = (rank) => {
    if (rank <= 3) return 'top-three';
    if (isCurrentUser) return 'current-user';
    return 'regular';
  };

  const getLevelBadge = (level) => {
    const levelConfig = {
      'Bronze': { icon: '🥉', color: '#CD7F32', gradient: 'linear-gradient(135deg, #CD7F32, #B8860B)' },
      'Silver': { icon: '🥈', color: '#C0C0C0', gradient: 'linear-gradient(135deg, #C0C0C0, #A8A8A8)' },
      'Gold': { icon: '🥇', color: '#FFD700', gradient: 'linear-gradient(135deg, #FFD700, #FFA500)' },
      'Platinum': { icon: '💎', color: '#E5E4E2', gradient: 'linear-gradient(135deg, #E5E4E2, #C0C0C0)' }
    };
    
    return levelConfig[level] || levelConfig['Bronze'];
  };

  const levelConfig = getLevelBadge(user.level);

  return (
    <div className={`leaderboard-card ${getRankClass(rank)} ${isCurrentUser ? 'current-user' : ''}`}>
      <div className="rank-section">
        <span className="rank-icon">{getRankIcon(rank)}</span>
        <span className="rank-number">{rank}</span>
      </div>
      
      <div className="user-section">
        <div className="user-avatar">
          <img 
            src={user.photoUrl || `https://i.pravatar.cc/150?img=${user.id}`} 
            alt={user.name}
            onError={(e) => {
              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`;
            }}
          />
        </div>
        
        <div className="user-info">
          <div className="user-name">
            {user.name}
            {isCurrentUser && <span className="you-badge">You</span>}
          </div>
          <div className="user-level">
            <span 
              className="level-badge"
              style={{ background: levelConfig.gradient }}
            >
              {levelConfig.icon} {user.level}
            </span>
          </div>
        </div>
      </div>
      
      <div className="points-section">
        <div className="weekly-points">
          <span className="points-number">{user.weeklyPoints}</span>
          <span className="points-label">pts this week</span>
        </div>
        
        {rank <= 3 && (
          <div className="top-three-bonus">
            <span className="bonus-text">+50 bonus pts</span>
          </div>
        )}
      </div>
      
      {rank <= 3 && (
        <div className="glow-effect"></div>
      )}
    </div>
  );
};

export default LeaderboardCard;
