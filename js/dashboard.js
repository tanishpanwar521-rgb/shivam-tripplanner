// Dashboard Logic

document.addEventListener('DOMContentLoaded', () => {
    // 1. Check Auth (Redirect to login if not logged in)
    // Wait for Auth module to be available if it's loaded asynchronously, 
    // but typically it's included before dashboard.js
    if (typeof Auth !== 'undefined') {
        const token = localStorage.getItem('authToken');
        if (!token) {
            window.location.href = 'login.html';
            return;
        }

        // Fetch User Info
        fetch('/api/auth/me', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
        .then(res => res.json())
        .then(data => {
            if (data.user) {
                // Update User Profile in UI
                const userNameElems = document.querySelectorAll('.user-profile h4');
                const userEmailElems = document.querySelectorAll('.user-profile p');
                
                userNameElems.forEach(el => el.textContent = data.user.name || 'Admin User');
                userEmailElems.forEach(el => el.textContent = data.user.email || 'admin@ujjaintripplanner.com');
            } else {
                // Invalid token
                localStorage.removeItem('authToken');
                window.location.href = 'login.html';
            }
        })
        .catch(err => console.error("Error fetching user data:", err));
    }

    // 2. Handle Sidebar Navigation
    const navLinks = document.querySelectorAll('.sidebar-menu a');
    const sections = document.querySelectorAll('.dashboard-section, .dashboard-overview');

    // Initially show Overview
    sections.forEach(sec => sec.classList.remove('active'));
    if (document.getElementById('overview')) {
        document.getElementById('overview').classList.add('active');
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href').substring(1); // remove '#'
            
            // Allow normal links to work (e.g., Logout which might not have #id)
            if (!targetId || !document.getElementById(targetId)) return;
            
            e.preventDefault();

            // Update Active Link (on parent li)
            document.querySelectorAll('.sidebar-menu li').forEach(li => li.classList.remove('active'));
            link.parentElement.classList.add('active');

            // Show Target Section
            sections.forEach(sec => sec.classList.remove('active'));
            document.getElementById(targetId).classList.add('active');
            
            // Close mobile menu if open
            const sidebar = document.querySelector('.sidebar');
            if (window.innerWidth <= 768 && sidebar) {
                // In a real app we might toggle a class here
            }
        });
    });
});
