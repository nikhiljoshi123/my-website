const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = 3000;
// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '.'))); // Serve static files from current directory
// Mock Data
const leaderboardData = [
    { rank: 1, user: 'ByteMaster_X', platform: 'Codeforces', rating: 3859, trend: 'up', avatar: 'B', color: '#f44336' },
    { rank: 2, user: 'Algo_Rhythm', platform: 'Codeforces', rating: 3682, trend: 'same', avatar: 'A', color: '#9c27b0' },
    { rank: 3, user: 'CyberSage', platform: 'LeetCode', rating: 3405, trend: 'up', avatar: 'C', color: '#ffa116' },
    { rank: 4, user: 'DataDynamo', platform: 'Codeforces', rating: 3350, trend: 'down', avatar: 'D', color: '#2196f3' },
    { rank: 5, user: 'NullPointer', platform: 'AtCoder', rating: 3290, trend: 'up', avatar: 'N', color: '#4caf50' },
    { rank: 6, user: 'RecursionKing', platform: 'CodeChef', rating: 3100, trend: 'up', avatar: 'R', color: '#ff5722' },
    { rank: 7, user: 'GraphGuru', platform: 'LeetCode', rating: 2950, trend: 'down', avatar: 'G', color: '#795548' },
    { rank: 8, user: 'BitWise', platform: 'HackerRank', rating: 2800, trend: 'same', avatar: 'W', color: '#607d8b' }
];
const contestsData = [
    { name: 'Codeforces Round #950 (Div. 2)', platform: 'Codeforces', time: '2h 30m', date: 'Today, 17:35', status: 'Upcoming' },
    { name: 'Weekly Contest 400', platform: 'LeetCode', time: '1h 30m', date: 'Tomorrow, 08:00', status: 'Upcoming' },
    { name: 'AtCoder Beginner Contest 355', platform: 'AtCoder', time: '100m', date: 'Sat, 21:00', status: 'Upcoming' },
    { name: 'Starters 135', platform: 'CodeChef', time: '2h', date: 'Wed, 20:00', status: 'Upcoming' }
];
// API Routes
app.get('/api/leaderboard', (req, res) => {
    res.json(leaderboardData);
});
app.get('/api/contests', (req, res) => {
    res.json(contestsData);
});
app.post('/api/join', (req, res) => {
    const { email } = req.body;
    console.log(`New user joined: ${email}`);
    // Here you would typically save to a database
    res.json({ success: true, message: 'Welcome to NEXUS!' });
});
// Serve index.html for the root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
