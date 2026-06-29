document.addEventListener('DOMContentLoaded', function () {

    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Basic Validation
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();

            if (name.length < 2) {
                showStatus('Please enter a valid name.', 'error');
                return;
            }

            if (phone.length < 10) {
                showStatus('Please enter a valid phone number.', 'error');
                return;
            }

            // UI Loading state
            const submitBtn = document.getElementById('submitBtn');
            const originalText = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Sending...</span>';

            // Send to Web3Forms
            const formData = new FormData(contactForm);

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            })
                .then(async (response) => {
                    const json = await response.json();
                    if (response.status == 200) {
                        showStatus('Thank you! We have received your enquiry and will contact you shortly.', 'success');
                        contactForm.reset();
                    } else {
                        console.log(response);
                        showStatus(json.message || 'Something went wrong. Please try again.', 'error');
                    }
                })
                .catch(error => {
                    console.log(error);
                    showStatus('Something went wrong! Please try again later.', 'error');
                })
                .finally(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                });
        });
    }

    function showStatus(message, type) {
        formStatus.textContent = message;
        formStatus.classList.remove('hidden', 'bg-red-100', 'text-red-700', 'bg-green-100', 'text-green-700');

        if (type === 'error') {
            formStatus.classList.add('bg-red-100', 'text-red-700');
        } else {
            formStatus.classList.add('bg-green-100', 'text-green-700');
        }

        formStatus.classList.remove('hidden');
    }
    // Mobile Menu Toggle with Icon Switch
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');

    if (btn && menu) {
        const svgPath = btn.querySelector('path');
        const iconPaths = {
            open: 'M4 6h16M4 12h16M4 18h16', // Hamburger
            close: 'M6 18L18 6M6 6l12 12'   // X icon
        };

        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
            const isOpen = !menu.classList.contains('hidden');
            if (svgPath) {
                svgPath.setAttribute('d', isOpen ? iconPaths.close : iconPaths.open);
            }
        });
    }
});
