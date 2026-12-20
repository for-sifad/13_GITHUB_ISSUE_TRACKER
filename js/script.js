document.getElementById('sign-in-btn')
    .addEventListener('click', () => {
        const usernameInput = document.getElementById('username');
        const userName = usernameInput.value;

        const passwordInput = document.getElementById('password');
        const password = passwordInput.value;

        if (userName !== 'admin') {
            return alert('username invalid!');
        }
        else if (password !== 'admin123') {
            return alert('password invalid!');
        }
        else {
            alert('login successful!');
            window.location.assign('./issues.html')
        }


    });


