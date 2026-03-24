import React, { useState, useEffect } from 'react';
import LeaderboardCard from '../components/LeaderboardCard';

const Leaderboard = () => {
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [weekInfo, setWeekInfo] = useState({
    weekNumber: 1,
    year: 2024,
    endDate: '2024-01-21'
  });

  useEffect(() => {
    const fetchLeaderboardData = async () => {
      try {
        // Mock API call - replace with actual implementation
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Simulate API response
        const response = await fetch('/api/leaderboard', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setLeaderboardData(data.leaderboard);
          setCurrentUser(data.currentUser);
          setWeekInfo(data.weekInfo);
        } else {
          // Fallback to mock data
          console.log('Using mock data for leaderboard');
          setMockData();
        }
      } catch (error) {
        console.error('Failed to fetch leaderboard data:', error);
        setMockData();
      } finally {
        setLoading(false);
      }
    };

    const setMockData = () => {
      setLeaderboardData([
        { id: 1, name: 'Priya Sharma', level: 'Platinum', weeklyPoints: 245, photoUrl: 'https://i.pravatar.cc/150?img=1' },
        { id: 2, name: 'Rahul Kumar', level: 'Gold', weeklyPoints: 198, photoUrl: 'https://i.pravatar.cc/150?img=2' },
        { id: 3, name: 'Ananya Singh', level: 'Gold', weeklyPoints: 187, photoUrl: 'https://i.pravatar.cc/150?img=3' },
        { id: 4, name: 'Vikram Patel', level: 'Silver', weeklyPoints: 156, photoUrl: 'https://i.pravatar.cc/150?img=4' },
        { id: 5, name: 'Sneha Reddy', level: 'Silver', weeklyPoints: 142, photoUrl: 'https://i.pravatar.cc/150?img=5' },
        { id: 6, name: 'Arjun Desai', level: 'Silver', weeklyPoints: 128, photoUrl: 'https://i.pravatar.cc/150?img=6' },
        { id: 7, name: 'Meera Joshi', level: 'Bronze', weeklyPoints: 115, photoUrl: 'https://i.pravatar.cc/150?img=7' },
        { id: 8, name: 'Kiran Rao', level: 'Bronze', weeklyPoints: 98, photoUrl: 'https://i.pravatar.cc/150?img=8' },
        { id: 9, name: 'Aditya Verma', level: 'Bronze', weeklyPoints: 87, photoUrl: 'https://i.pravatar.cc/150?img=9' },
        { id: 10, name: 'Pooja Gupta', level: 'Bronze', weeklyPoints: 76, photoUrl: 'https://i.pravatar.cc/150?img=10' }
      ]);
      
      setCurrentUser({
        id: 'current',
        name: 'You',
        level: 'Silver',
        weeklyPoints: 134,
        rank: 4,
        photoUrl: 'https://i.pravatar.cc/150?img=current'
      });
    };

    fetchLeaderboardData();
  }, []);

  if (loading) {
    return (
      <div className="leaderboard loading">
        <div className="loading-spinner">Loading leaderboard...</div>
      </div>
    );
  }

  return (
    <div className="leaderboard">
      <div className="page-header">
        <h1>🏆 Weekly Leaderboard</h1>
        <p>Week {weekInfo.weekNumber}, {weekInfo.year} • Ends {weekInfo.endDate}</p>
      </div>

      <div className="motivational-banner">
        <div className="banner-content">
          <span className="banner-icon">🚀</span>
          <span className="banner-text">Be active! Earn points to reach the Top 10!</span>
          <span className="banner-emoji">💪</span>
        </div>
      </div>

      <div className="leaderboard-content">
        <div className="top-three-section">
          <h2>🥇 Top 3 Champions</h2>
          <div className="top-three-grid">
            {leaderboardData.slice(0, 3).map((user, index) => (
              <div key={user.id} className={`top-three-card rank-${index + 1}`}>
                <LeaderboardCard user={user} rank={index + 1} />
              </div>
            ))}
          </div>
        </div>

        <div className="full-leaderboard">
          <h2>📊 Complete Rankings</h2>
          <div className="leaderboard-list">
            {leaderboardData.map((user, index) => (
              <LeaderboardCard 
                key={user.id} 
                user={user} 
                rank={index + 1}
                isCurrentUser={user.id === currentUser?.id}
              />
            ))}
          </div>
        </div>

        {currentUser && (
          <div className="current-user-section">
            <h2>👤 Your Performance</h2>
            <div className="current-user-card">
              <LeaderboardCard 
                user={currentUser} 
                rank={currentUser.rank}
                isCurrentUser={true}
              />
            </div>
          </div>
        )}
      </div>

      <div className="leaderboard-footer">
        <div className="footer-info">
          <h3>🎯 How Rankings Work</h3>
          <ul>
            <li>Points reset every Monday at 12:00 AM</li>
            <li>Top 3 users get +50 bonus points</li>
            <li>Rankings update in real-time</li>
            <li>Stay active to maintain your position!</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
