const form = document.getElementById('form-register');

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const companyInput = document.getElementById('company');
const messageInput = document.getElementById('message');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (validateForm()) {
        const contact = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            phone: phoneInput.value.trim(),
            company: companyInput.value.trim(),
            message: messageInput.value.trim()
        };

        console.log(contact);
        form.reset();
    }

})

function validateForm() {
    checkUsername();
    checkEmail();
    checkPhone();
    checkCompany();
    checkMessage();

    const formItems = [ ...form.querySelectorAll('.label-input') ];
    const isValid = formItems.every((formItem) => {
        return !formItem.classList.contains('error');
    });

    return isValid;
}


function checkUsername() {
    const nameValue = nameInput.value.trim();

    if (nameValue === '') {
        showErrorMessage(nameInput, 'O nome é obrigatório');
    } else {
        nameInput.parentElement.classList.remove('error');
    }
}

function checkEmail() {
    const emailValue = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailValue === '') {
        showErrorMessage(emailInput, 'O email é obrigatório');
    } else if (!emailRegex.test(emailValue)) {
        showErrorMessage(emailInput, 'Por favor, insira um email válido');
    } else {
        emailInput.parentElement.classList.remove('error');
    } 
}

function checkPhone() {
    const phoneValue = phoneInput.value.trim();
    const phoneRegex = /^\d{3}(?:\s?\d{3}){2}$/; // Expressão regular para validar o formato do telefone (9 dígitos) permitindo espaços opcionais entre os grupos de dígitos

    if (phoneValue === '') {
        showErrorMessage(phoneInput, 'O telefone é obrigatório');
    } else if (!phoneRegex.test(phoneValue)) {
        showErrorMessage(phoneInput, 'Por favor, insira um telefone válido (9 dígitos)');
    } else {
        phoneInput.parentElement.classList.remove('error');
    }
}

function checkCompany() {
    const companyValue = companyInput.value.trim();

    if (companyValue === '') {
        showErrorMessage(companyInput, 'A empresa é obrigatória');
    } else if (companyValue.length > 50) {
        showErrorMessage(companyInput, 'Máximo de 50 caracteres');
    } else {
        companyInput.parentElement.classList.remove('error');
    }
}

function checkMessage() {
    const messageValue = messageInput.value.trim();

    if (messageValue === '') {
        showErrorMessage(messageInput, 'A mensagem é obrigatória');
    } else if (messageValue.length > 500) {
        showErrorMessage(messageInput, 'Máximo de 500 caracteres');
    }
    else {
        messageInput.parentElement.classList.remove('error');
    }
}


function showErrorMessage(input, message) {
    const formItem = input.parentElement;
    formItem.classList.add('error');
    const errorMessage = formItem.querySelector('.error-message');
    errorMessage.textContent = message;
  
}
