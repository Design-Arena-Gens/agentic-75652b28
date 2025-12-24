import { useState, useEffect } from 'react';
import Head from 'next/head';

// Generate random follower names
const firstNames = ['Alex', 'Jordan', 'Taylor', 'Casey', 'Morgan', 'Riley', 'Quinn', 'Avery', 'Blake', 'Cameron', 'Drew', 'Emery', 'Finley', 'Harper', 'Jamie', 'Kendall', 'Logan', 'Madison', 'Noah', 'Oakley', 'Parker', 'Reese', 'Sage', 'Tyler', 'Winter', 'Zion', 'Aria', 'Bailey', 'Charlie', 'Dakota', 'Eden', 'Frankie', 'Gray', 'Hayden', 'Indie', 'Jesse', 'Kai', 'Lennon', 'Marley', 'Nico', 'Ocean', 'Phoenix', 'River', 'Sky', 'Tatum', 'Val', 'Wren', 'Xen', 'Yuki', 'Zen'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Wilson', 'Anderson', 'Taylor', 'Thomas', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts', 'Turner', 'Phillips', 'Evans'];

function generateFollowers(count) {
  const followers = [];
  for (let i = 0; i < count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const username = `${firstName.toLowerCase()}${lastName.toLowerCase()}${Math.floor(Math.random() * 999)}`;
    followers.push({
      id: i + 1,
      name: `${firstName} ${lastName}`,
      username: `@${username}`,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
      followedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    });
  }
  return followers;
}

export default function Home() {
  const [followers, setFollowers] = useState([]);
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    setFollowers(generateFollowers(500));
    setTimeout(() => setShowConfetti(false), 5000);
  }, []);

  return (
    <>
      <Head>
        <title>🎉 You Have 500 Followers!</title>
        <meta name="description" content="Congratulations! You now have 500 followers!" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🎉</text></svg>" />
      </Head>

      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes confetti {
          0% { transform: translateY(-100vh) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <style jsx>{`
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
        }
        .header {
          text-align: center;
          padding: 40px 20px;
          color: white;
        }
        .title {
          font-size: 3rem;
          margin-bottom: 10px;
          animation: float 3s ease-in-out infinite;
        }
        .subtitle {
          font-size: 1.5rem;
          opacity: 0.9;
        }
        .stats-card {
          background: white;
          border-radius: 20px;
          padding: 30px;
          margin: 20px auto;
          max-width: 400px;
          text-align: center;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: pulse 2s ease-in-out infinite;
        }
        .follower-count {
          font-size: 5rem;
          font-weight: bold;
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .follower-label {
          font-size: 1.5rem;
          color: #666;
          text-transform: uppercase;
          letter-spacing: 3px;
        }
        .followers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 15px;
          margin-top: 30px;
        }
        .follower-card {
          background: white;
          border-radius: 12px;
          padding: 15px;
          display: flex;
          align-items: center;
          gap: 15px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s, box-shadow 0.2s;
          animation: slideIn 0.5s ease-out forwards;
          opacity: 0;
        }
        .follower-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }
        .avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: #f0f0f0;
        }
        .follower-info {
          flex: 1;
        }
        .follower-name {
          font-weight: 600;
          color: #333;
          margin-bottom: 2px;
        }
        .follower-username {
          color: #667eea;
          font-size: 0.9rem;
        }
        .followed-at {
          font-size: 0.75rem;
          color: #999;
        }
        .confetti {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          overflow: hidden;
          z-index: 1000;
        }
        .confetti-piece {
          position: absolute;
          width: 10px;
          height: 10px;
          animation: confetti 3s ease-in-out forwards;
        }
        .celebration-emoji {
          font-size: 2rem;
          display: inline-block;
          animation: float 2s ease-in-out infinite;
        }
      `}</style>

      {showConfetti && (
        <div className="confetti">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="confetti-piece"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                backgroundColor: ['#667eea', '#764ba2', '#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff'][Math.floor(Math.random() * 6)],
                borderRadius: Math.random() > 0.5 ? '50%' : '0',
              }}
            />
          ))}
        </div>
      )}

      <div className="container">
        <header className="header">
          <h1 className="title">
            <span className="celebration-emoji">🎉</span> Congratulations! <span className="celebration-emoji">🎉</span>
          </h1>
          <p className="subtitle">You asked for 500 followers, and here they are!</p>
        </header>

        <div className="stats-card">
          <div className="follower-count">500</div>
          <div className="follower-label">Followers</div>
          <p style={{ marginTop: '10px', color: '#999' }}>
            🔥 You&apos;re on fire! 🔥
          </p>
        </div>

        <div className="followers-grid">
          {followers.map((follower, index) => (
            <div
              key={follower.id}
              className="follower-card"
              style={{ animationDelay: `${(index % 20) * 0.05}s` }}
            >
              <img
                src={follower.avatar}
                alt={follower.name}
                className="avatar"
              />
              <div className="follower-info">
                <div className="follower-name">{follower.name}</div>
                <div className="follower-username">{follower.username}</div>
                <div className="followed-at">Followed {follower.followedAt}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
