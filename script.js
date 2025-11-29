document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const body = document.body;
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Prevent scrolling when menu is open
        if (navLinks.classList.contains('active')) {
            body.style.overflow = 'hidden';
            mobileMenuBtn.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            body.style.overflow = 'auto';
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            body.style.overflow = 'auto';
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    // Smooth Scrolling with Header Offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    // Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    // Select elements to animate
    const animatedElements = document.querySelectorAll('.feature-card, .resource-item, .platform-logo, .section-header, .code-window');
    animatedElements.forEach(el => {
        el.classList.add('fade-in-scroll'); // Add class for animation
        observer.observe(el);
    });
    // Particle Network Animation
    const canvas = document.getElementById('hero-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            initParticles();
        }
        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.size = Math.random() * 2 + 1;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }
            draw() {
                ctx.fillStyle = 'rgba(100, 255, 218, 0.5)';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        function initParticles() {
            particles = [];
            const particleCount = Math.min(Math.floor(window.innerWidth / 10), 100);
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        }
        function animate() {
            ctx.clearRect(0, 0, width, height);
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < 150) {
                        ctx.strokeStyle = `rgba(100, 255, 218, ${0.1 - distance / 1500})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animate);
        }
        window.addEventListener('resize', resize);
        resize();
        animate();
    }
    // Typewriter Effect
    const codeElement = document.getElementById('typewriter-code');
    if (codeElement) {
        const codeText = `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    vector<string> skills = {"Algorithms", "Data Structures", "Logic"};
    sort(skills.begin(), skills.end());
    
    cout << "Ready to master: ";
    for(const auto& skill : skills) {
        cout << skill << " ";
    }
    return 0;
}`;
        let i = 0;
        function typeWriter() {
            if (i < codeText.length) {
                codeElement.textContent += codeText.charAt(i);
                i++;
                setTimeout(typeWriter, 20); // Typing speed
            } else {
                // Syntax highlighting could be re-applied here if using a library
                // For now, we just let it be plain text or simple CSS coloring
            }
        }
        // Start typing after a slight delay
        setTimeout(typeWriter, 1000);
    }
    // Fetch and Render Leaderboard
    async function fetchLeaderboard() {
        try {
            const response = await fetch('/api/leaderboard');
            const data = await response.json();
            const leaderboardContainer = document.querySelector('.leaderboard-container');
            // Keep the header
            const header = leaderboardContainer.querySelector('.leaderboard-header');
            leaderboardContainer.innerHTML = '';
            leaderboardContainer.appendChild(header);
            data.forEach((entry, index) => {
                const row = document.createElement('div');
                row.className = `leaderboard-row ${index < 3 ? 'top-rank' : ''} fade-in-scroll`;
                let rankIcon = '';
                if (index === 0) rankIcon = '<i class="fas fa-crown gold"></i>';
                else if (index === 1) rankIcon = '<i class="fas fa-crown silver"></i>';
                else if (index === 2) rankIcon = '<i class="fas fa-crown bronze"></i>';
                let platformClass = '';
                if (entry.platform === 'Codeforces') platformClass = 'cf';
                else if (entry.platform === 'LeetCode') platformClass = 'lc';
                else if (entry.platform === 'AtCoder') platformClass = 'ac';
                else platformClass = 'cf'; // Default
                let trendIcon = '';
                if (entry.trend === 'up') trendIcon = '<i class="fas fa-arrow-up"></i>';
                else if (entry.trend === 'down') trendIcon = '<i class="fas fa-arrow-down"></i>';
                else trendIcon = '<i class="fas fa-minus"></i>';
                row.innerHTML = `
                    <div class="col-rank">${rankIcon} ${entry.rank}</div>
                    <div class="col-user">
                        <div class="user-avatar" style="background-color: ${entry.color};">${entry.avatar}</div>
                        <span>${entry.user}</span>
                    </div>
                    <div class="col-platform"><span class="tag ${platformClass}">${entry.platform}</span></div>
                    <div class="col-rating">${entry.rating} <span class="trend ${entry.trend}">${trendIcon}</span></div>
                `;
                leaderboardContainer.appendChild(row);
                // Re-observe new elements for animation
                observer.observe(row);
            });
        } catch (error) {
            console.error('Error fetching leaderboard:', error);
        }
    }
    fetchLeaderboard();
    // Fetch and Render Contests
    async function fetchContests() {
        try {
            const response = await fetch('/api/contests');
            const data = await response.json();
            const contestsList = document.querySelector('.contests-list');
            contestsList.innerHTML = ''; // Clear loading text
            data.forEach(contest => {
                const item = document.createElement('div');
                item.className = 'contest-item fade-in-scroll';
                let iconClass = 'fa-code';
                if (contest.platform === 'Codeforces') iconClass = 'fa-chart-bar';
                else if (contest.platform === 'LeetCode') iconClass = 'fa-code-branch';
                else if (contest.platform === 'AtCoder') iconClass = 'fa-laptop-code';
                else if (contest.platform === 'CodeChef') iconClass = 'fa-utensils';
                item.innerHTML = `
                    <div class="contest-info">
                        <h4>${contest.name}</h4>
                        <div class="contest-meta">
                            <span><i class="fas ${iconClass}"></i> ${contest.platform}</span>
                            <span><i class="far fa-clock"></i> ${contest.time}</span>
                            <span><i class="far fa-calendar-alt"></i> ${contest.date}</span>
                        </div>
                    </div>
                    <button class="btn-small">Register</button>
                `;
                contestsList.appendChild(item);
                observer.observe(item);
            });
        } catch (error) {
            console.error('Error fetching contests:', error);
        }
    }
    fetchContests();
    // Handle Join Buttons
    document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            if (btn.textContent.includes('Join') || btn.textContent.includes('Start')) {
                e.preventDefault();
                // Simulate a join action
                try {
                    const response = await fetch('/api/join', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ email: 'user@example.com' }) // Mock email
                    });
                    const result = await response.json();
                    alert(result.message);
                } catch (error) {
                    console.error('Error joining:', error);
                }
            }
        });
    });
});
