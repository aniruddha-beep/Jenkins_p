document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('feedbackForm');
    const resetBtn = document.getElementById('resetBtn');

    resetBtn.addEventListener('click', () => {
        form.reset();
        // Clear all error messages on reset
        document.querySelectorAll('.error').forEach(el => el.style.display = 'none');
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        const name = document.getElementById('studentName').value.trim();
        if (name === '') {
            document.getElementById('nameError').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('nameError').style.display = 'none';
        }

        const email = document.getElementById('email').value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '' || !emailPattern.test(email)) {
            document.getElementById('emailError').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('emailError').style.display = 'none';
        }

        const mobile = document.getElementById('mobile').value.trim();
        const mobilePattern = /^[0-9]{10}$/;
        if (mobile === '' || !mobilePattern.test(mobile)) {
            document.getElementById('mobileError').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('mobileError').style.display = 'none';
        }

        const department = document.getElementById('department').value;
        if (department === '') {
            document.getElementById('departmentError').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('departmentError').style.display = 'none';
        }

        const gender = document.querySelector('input[name="gender"]:checked');
        if (!gender) {
            document.getElementById('genderError').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('genderError').style.display = 'none';
        }

        const comments = document.getElementById('comments').value.trim();
        if (comments === '') {
            document.getElementById('commentsError').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('commentsError').style.display = 'none';
        }

        if (isValid) {
            alert('Feedback submitted successfully!');
            form.reset();
        }
    });
});
