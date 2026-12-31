
export function checkUsername(nameInput) {
    const nameValue = nameInput.value.trim();

    if (nameValue === '') {
        showErrorMessage(nameInput, 'O nome é obrigatório');
    } else {
        nameInput.parentElement.classList.remove('error');
    }
}

export function checkEmail(emailInput) {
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

export function checkPhone(phoneInput) {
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

export function checkCompany(companyInput) {
    const companyValue = companyInput.value.trim();

    if (companyValue === '') {
        showErrorMessage(companyInput, 'A empresa é obrigatória');
    } else if (companyValue.length > 50) {
        showErrorMessage(companyInput, 'Máximo de 50 caracteres');
    } else {
        companyInput.parentElement.classList.remove('error');
    }
}

export function checkMessage(messageInput) {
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


export function showErrorMessage(input, message) {
    const formItem = input.parentElement;
    formItem.classList.add('error');
    const errorMessage = formItem.querySelector('.error-message');
    errorMessage.textContent = message;
  
}