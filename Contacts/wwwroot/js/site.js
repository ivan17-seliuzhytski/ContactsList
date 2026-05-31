const Dialog = document.getElementById('Popup');
const popupContent = document.getElementById('popup');

document.addEventListener('click', function (e) {
    const targetClick = e.target.closest('.open-popup-btn');

    if (targetClick) {
        const contactId = targetClick.getAttribute('data-id');

        fetch(`/Contact/GetModal?id=${contactId}`)
            .then(res => res.text())
            .then(htmlCode => {
                popupContent.innerHTML = htmlCode;
                Dialog.showModal();
                formSettings();
            });
    }
});

function formSettings() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const nameInput = form.querySelector('[name="Name"]');
    const phoneInput = form.querySelector('[name="MobilePhone"]');
    const jobInput = form.querySelector('[name="JobTitle"]');
    const dateInput = form.querySelector('[name="BirthDate"]');

    if (phoneInput) {
        phoneInput.addEventListener('input', function () {
            let num = phoneInput.value.replace(/\D/g, "");

            if (num.startsWith("375")) {
                num = num.substring(3);
            }

            let format = "";
            if (num.length > 0) format += "+375 (" + num.substr(0, 2);
            if (num.length > 2) format += ") " + num.substr(2, 3);
            if (num.length > 5) format += "-" + num.substr(5, 2);
            if (num.length > 7) format += "-" + num.substr(7, 2);

            phoneInput.value = format;
        });
    }

    if (nameInput) {
        nameInput.addEventListener('input', function () {
            let value = nameInput.value.replace(/\d/g, "");

            if (value.length > 0) {
                value = value.charAt(0).toUpperCase() + value.slice(1);
            }

            nameInput.value = value;
        });
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        form.querySelectorAll('.input-error').forEach(el => el.remove());
        let isValid = true;

        function showError(inputElement, text) {
            const errorSpan = document.createElement('span');
            errorSpan.className = 'input-error';
            errorSpan.innerText = text;
            inputElement.parentNode.appendChild(errorSpan);
            isValid = false;
        }

        const nameValue = nameInput.value.trim();
        const nameRegex = /^[A-Za-zА-Яа-яЁё\s\-'`]+$/;

        if (nameValue.length < 2) showError(nameInput, "Имя должно содержать не менее 2 символов.");
        else if (!nameRegex.test(nameValue)) showError(nameInput, "Имя должно состоять только из букв, апострофов и дефисов.");


        if (!phoneInput.value) showError(phoneInput, "Телефон не может быть пустым.");
        else if (phoneInput.value.length < 19) showError(phoneInput, "Введите полный номер телефона.");

        if (jobInput) {
            const jobValue = jobInput.value.trim();
            const jobRegex = /^[A-Za-zА-Яа-яЁё\s\-]+$/;

            if (jobValue.length > 0) {
                if (jobValue.length < 3) {
                    showError(jobInput, "Должность должна содержать не менее 3 символов.");
                } else if (!jobRegex.test(jobValue)) {
                    showError(jobInput, "Должность должна состоять только из букв и дефисов.");
                }
            }
        }

        if (!dateInput.value) showError(dateInput, "Укажите дату рождения.");
        else if (new Date(dateInput.value) > new Date()) showError(dateInput, "Дата рождения не может быть в будущем.");

        if (!isValid) return;

        const formData = new FormData(form);

        fetch(form.action, {
            method: 'POST',
            body: formData
        })
            .then(res => res.text())
            .then(result => {
                if (result.includes('"success":true')) {
                    Dialog.close();
                    location.reload();
                } else {
                    popupContent.innerHTML = result;
                    formSettings();
                }
            });
    });

    const deleteBtn = document.getElementById('deleteContactBtn');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', function () {
            if (confirm("Вы точно хотите удалить этот контакт?")) {
                const contactId = document.getElementById('contactIdField').value;

                fetch(`/Contact/Delete?id=${contactId}`, { method: 'POST' })
                    .then(res => res.json())
                    .then(data => {
                        if (data.success) {
                            Dialog.close();
                            location.reload();
                        }
                    });
            }
        });
    }
}