// Register Form
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        // Validation
        if (password !== confirmPassword) {
            showSnackbar('Passwords do not match!');
            return;
        }

        // Get existing users
        let users = JSON.parse(localStorage.getItem('users')) || [];

        // Check if email exists
        if (users.some(u => u.email === email)) {
            showSnackbar('Email already registered!');
            return;
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            name,
            email,
            password
        };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        showSnackbar('Registration successful! Redirecting to login...');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
    });
}

// Login Form
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Check admin hardcoded
        if (email === 'admin@gmail.com' && password === 'admin123') {
            const adminUser = {
                id: 'admin',
                name: 'Admin',
                email: 'admin@gmail.com',
                isAdmin: true
            };
            localStorage.setItem('loggedInUser', JSON.stringify(adminUser));
            showSnackbar('Login successful (Admin)! Redirecting...');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
            return;
        }

        // Check regular users
        let users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            localStorage.setItem('loggedInUser', JSON.stringify(user));
            showSnackbar('Login successful! Redirecting...');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        } else {
            showSnackbar('Invalid email or password!');
        }
    });
}
