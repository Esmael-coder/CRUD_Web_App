import { createContact } from "./api.js";
import { checkUsername, checkEmail, checkPhone, checkCompany,checkMessage } from "./validation.js";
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

        createContact(contact)
        form.reset();
    }

})

function validateForm() {
    checkUsername(nameInput);
    checkEmail(emailInput);
    checkPhone(phoneInput);
    checkCompany(companyInput);
    checkMessage(messageInput);

    const formItems = [ ...form.querySelectorAll('.label-input') ];
    const isValid = formItems.every((formItem) => {
        return !formItem.classList.contains('error');
    });

    return isValid;
}

