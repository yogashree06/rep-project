import React, { useState, useEffect } from 'react';
import LevelProgressBar from '../components/LevelProgressBar';
import PointsWallet from '../components/PointsWallet';

const PointsSystem = () => {
  const [userData, setUserData] = useState({
    currentPoints: 450,
    level: 'Silver',
    nextLevelThreshold: 500
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        // Mock API call - replace with actual implementation
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Simulate API response
        const response = await fetch('/api/points', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setUserData(data);
        } else {
          // Fallback to mock data
          console.log('Using mock data for points system');
        }
      } catch (error) {
        console.error('Failed to fetch user data:', error);
        // Use mock data as fallback
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const getLevelInfo = (points) => {
    if (points >= 1000) return { level: 'Platinum', nextThreshold: null };
    if (points >= 500) return { level: 'Gold', nextThreshold: 1000 };
    if (points >= 200) return { level: 'Silver', nextThreshold: 500 };
    return { level: 'Bronze', nextThreshold: 200 };
  };

  const levelInfo = getLevelInfo(userData.currentPoints);

  if (loading) {
    return (
      <div className="points-system loading">
        <div className="loading-spinner">Loading your progress...</div>
      </div>
    );
  }

  return (
    <div className="points-system">
      <div className="page-header">
        <h1>🎯 Activity Points & Level System</h1>
        <p>Earn points by being active and unlock amazing rewards!</p>
      </div>

      <div className="level-section">
        <LevelProgressBar 
          currentPoints={userData.currentPoints}
          level={levelInfo.level}
          nextLevelThreshold={levelInfo.nextThreshold || 1000}
        />
      </div>

      <div className="benefits-section">
        <h2>🎁 Level Benefits</h2>
        <div className="benefits-grid">
          <div className={`benefit-card ${levelInfo.level === 'Bronze' ? 'current' : levelInfo.level !== 'Bronze' ? 'unlocked' : 'locked'}`}>
            <div className="benefit-icon">🥉</div>
            <h3>Bronze (0-199 pts)</h3>
            <ul>
              <li>Basic job access</li>
              <li>Profile creation</li>
              <li>Job applications</li>
            </ul>
          </div>
          
          <div className={`benefit-card ${levelInfo.level === 'Silver' ? 'current' : levelInfo.level !== 'Bronze' ? 'unlocked' : 'locked'}`}>
            <div className="benefit-icon">🥈</div>
            <h3>Silver (200-499 pts)</h3>
            <ul>
              <li>All Bronze benefits</li>
              <li>Resume tips access</li>
              <li>Priority support</li>
            </ul>
          </div>
          
          <div className={`benefit-card ${levelInfo.level === 'Gold' ? 'current' : levelInfo.level === 'Platinum' ? 'unlocked' : 'locked'}`}>
            <div className="benefit-icon">🥇</div>
            <h3>Gold (500-999 pts)</h3>
            <ul>
              <li>All Silver benefits</li>
              <li>Highlighted profile</li>
              <li>Advanced filters</li>
            </ul>
          </div>
          
          <div className={`benefit-card ${levelInfo.level === 'Platinum' ? 'current' : 'locked'}`}>
            <div className="benefit-icon">💎</div>
            <h3>Platinum (1000+ pts)</h3>
            <ul>
              <li>All Gold benefits</li>
              <li>Early job access</li>
              <li>Mock interview tokens</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="activities-section">
        <h2>📈 How to Earn Points</h2>
        <div className="activities-grid">
          <div className="activity-card">
            <div className="activity-icon">✅</div>
            <div className="activity-info">
              <h3>Complete Profile</h3>
              <span className="activity-points">+50 pts</span>
            </div>
          </div>
          
          <div className="activity-card">
            <div className="activity-icon">🌅</div>
            <div className="activity-info">
              <h3>Daily Login</h3>
              <span className="activity-points">+5 pts</span>
            </div>
          </div>
          
          <div className="activity-card">
            <div className="activity-icon">💼</div>
            <div className="activity-info">
              <h3>Apply for Jobs</h3>
              <span className="activity-points">+10 pts</span>
            </div>
          </div>
          
          <div className="activity-card">
            <div className="activity-icon">👥</div>
            <div className="activity-info">
              <h3>Refer Friends</h3>
              <span className="activity-points">+100 pts</span>
            </div>
          </div>
          
          <div className="activity-card">
            <div className="activity-icon">📝</div>
            <div className="activity-info">
              <h3>Attend Mock Tests</h3>
              <span className="activity-points">+30 pts</span>
            </div>
          </div>
          
          <div className="activity-card">
            <div className="activity-icon">🧠</div>
            <div className="activity-info">
              <h3>Pass Skill Tests</h3>
              <span className="activity-points">+20 pts</span>
            </div>
          </div>
        </div>
      </div>

      <PointsWallet userId="current-user" />
    </div>
  );
};

export default PointsSystem;
