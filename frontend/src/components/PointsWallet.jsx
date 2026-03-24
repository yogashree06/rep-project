import React, { useState, useEffect } from 'react';

const PointsWallet = ({ userId }) => {
  const [pointsData, setPointsData] = useState({
    totalPoints: 0,
    recentActivity: [],
    availableRewards: []
  });
  const [loading, setLoading] = useState(true);

  // Mock data - replace with actual API calls
  useEffect(() => {
    const fetchPointsData = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setPointsData({
          totalPoints: 450,
          recentActivity: [
            { id: 1, action: 'Daily Login', points: 5, date: '2024-01-15', icon: '🌅' },
            { id: 2, action: 'Applied for Job', points: 10, date: '2024-01-15', icon: '💼' },
            { id: 3, action: 'Completed Profile', points: 50, date: '2024-01-14', icon: '✅' },
            { id: 4, action: 'Passed Skill Test', points: 20, date: '2024-01-13', icon: '🧠' },
            { id: 5, action: 'Attended Mock Test', points: 30, date: '2024-01-12', icon: '📝' }
          ],
          availableRewards: [
            { id: 1, name: 'Profile Boost', cost: 100, description: 'Highlight your profile for 7 days', icon: '⭐' },
            { id: 2, name: 'Mentorship Session', cost: 200, description: '30-min session with industry expert', icon: '👨‍🏫' },
            { id: 3, name: 'Resume Review', cost: 50, description: 'Professional resume feedback', icon: '📄' },
            { id: 4, name: 'Mock Interview', cost: 150, description: 'Practice interview with feedback', icon: '🎯' }
          ]
        });
      } catch (error) {
        console.error('Failed to fetch points data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPointsData();
  }, [userId]);

  const handleRedeemReward = async (rewardId) => {
    try {
      // API call to redeem reward
      console.log(`Redeeming reward ${rewardId}`);
      // Update points after redemption
      setPointsData(prev => ({
        ...prev,
        totalPoints: prev.totalPoints - pointsData.availableRewards.find(r => r.id === rewardId)?.cost
      }));
    } catch (error) {
      console.error('Failed to redeem reward:', error);
    }
  };

  if (loading) {
    return (
      <div className="points-wallet loading">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  return (
    <div className="points-wallet">
      <div className="wallet-header">
        <h2>🎯 Points Wallet</h2>
        <div className="total-points">
          <span className="points-number">{pointsData.totalPoints}</span>
          <span className="points-label">Total Points</span>
        </div>
      </div>

      <div className="wallet-sections">
        <div className="recent-activity">
          <h3>📈 Recent Activity</h3>
          <div className="activity-list">
            {pointsData.recentActivity.map(activity => (
              <div key={activity.id} className="activity-item">
                <span className="activity-icon">{activity.icon}</span>
                <div className="activity-details">
                  <span className="activity-action">{activity.action}</span>
                  <span className="activity-date">{activity.date}</span>
                </div>
                <span className="activity-points">+{activity.points} pts</span>
              </div>
            ))}
          </div>
        </div>

        <div className="available-rewards">
          <h3>🎁 Redeem Points</h3>
          <div className="rewards-grid">
            {pointsData.availableRewards.map(reward => (
              <div key={reward.id} className="reward-card">
                <div className="reward-icon">{reward.icon}</div>
                <div className="reward-info">
                  <h4>{reward.name}</h4>
                  <p>{reward.description}</p>
                  <div className="reward-footer">
                    <span className="reward-cost">{reward.cost} pts</span>
                    <button 
                      className={`redeem-btn ${pointsData.totalPoints >= reward.cost ? 'available' : 'unavailable'}`}
                      onClick={() => handleRedeemReward(reward.id)}
                      disabled={pointsData.totalPoints < reward.cost}
                    >
                      {pointsData.totalPoints >= reward.cost ? 'Redeem' : 'Not Enough Points'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PointsWallet;
