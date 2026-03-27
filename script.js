document.addEventListener('DOMContentLoaded', () => {

    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailErrorMsg = document.getElementById('emailError');
    const passwordErrorMsg = document.getElementById('passwordError');

    const togglePassword = document.getElementById('togglePassword');

    togglePassword.addEventListener('click', function () {

        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);

        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });

    const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    loginForm.addEventListener('submit', function (event) {
        event.preventDefault(); 

        emailErrorMsg.classList.add('hidden');
        passwordErrorMsg.classList.add('hidden');
        emailInput.classList.remove('border-red-500');
        passwordInput.classList.remove('border-red-500');

        const emailValue = emailInput.value.trim();
        const passwordValue = passwordInput.value;
        let isFormValid = true;

        if (!isValidEmail(emailValue)) {
            emailErrorMsg.classList.remove('hidden'); 
            emailInput.style.borderColor = "red";      
            isFormValid = false;
        } else {
            emailInput.style.borderColor = "#CED8DF";
        }

        if (passwordValue.length < 6) {
            passwordErrorMsg.classList.remove('hidden');
            passwordInput.style.borderColor = "red";
            isFormValid = false;
        } else {
            passwordInput.style.borderColor = "#CED8DF";
        }

        if (isFormValid) {
            const sessionData = {
                email: emailValue,
                loginAt: new Date().toISOString()
            };

            localStorage.setItem('userData', JSON.stringify(sessionData));

            alert('Login berhasil!');
            console.log('Login berhasil');
            console.log('Data tersimpan di localStorage:', sessionData);

            loginForm.reset();
        }
    });
});