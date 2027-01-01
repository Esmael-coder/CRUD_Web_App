import { checkUsername, checkEmail, checkPhone, checkCompany,checkMessage } from "./validation.js";
import { getContacts, updateContact, deleteContact } from "./api.js";
const tbody = document.getElementById("table-body")

let contacts = [];
let selectedContact = null

window.onload = async () => {
    contacts = await getContacts();
    displayContacts(contacts);
}


function displayContacts(contacts) {

    if (contacts === undefined || contacts.length === 0) {
        document.getElementById("none-contact-message").style.display = "block";
        return;
    }
    contacts.forEach((contact) => {
        const tr = document.createElement("tr");
        const tdName = document.createElement("td");
        const tdEmail = document.createElement("td");
        const tdPhone = document.createElement("td");
        const tdCompany = document.createElement("td");
        const tdMessage = document.createElement("td");
        const tdActions = document.createElement("td");
    
        tdName.textContent = contact.name;
        tdEmail.textContent = contact.email;
        tdPhone.textContent = contact.phone;
        tdCompany.textContent = contact.company;
        tdMessage.textContent = contact.message;
    
        const editButton = document.createElement("button");
        editButton.textContent = "Editar";
        editButton.classList.add("btn-edit", "btn-action");
        editButton.onclick = () => editContact(contact.id);
    
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("btn-delete", "btn-action");
        deleteButton.onclick = () => apagarContact(contact.id);
    
        tdActions.appendChild(editButton);
        tdActions.appendChild(deleteButton);
        tr.appendChild(tdName);
        tr.appendChild(tdEmail);
        tr.appendChild(tdPhone);
        tr.appendChild(tdCompany);
        tr.appendChild(tdMessage);
        tr.appendChild(tdActions);
        tbody.appendChild(tr);
    })
}


const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const companyInput = document.getElementById('company');
const messageInput = document.getElementById('message');
const form = document.getElementById("form-update")

//function para atualizar contacto
function editContact(contactId) {
    const contact = contacts.find(contact => contact.id === contactId)

    if (!contact) return;

    selectedContact = contactId

    nameInput.value = contact.name;
    emailInput.value = contact.email;
    phoneInput.value = contact.phone;
    companyInput.value = contact.company;
    messageInput.value = contact.message;

    openModal()
    
}

//function para apagar contacto
async function apagarContact(contactId) {
    const confirmation = window.confirm("Tem certeza que deseja deletar este contato?");
    if (confirmation) {
        await deleteContact(contactId);
        window.location.reload();
    }
}

const modal = document.getElementById("modal-overlay")
function openModal(){
    modal.style.display = "flex"
}

function closeModal(){
    modal.style.display = "none"
}


// função para submeter os novos dados
form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const isValid = validateForm();

    if (!isValid) return;

    const contactData = {
        name: nameInput.value,
        email: emailInput.value,
        phone: phoneInput.value,
        company: companyInput.value,
        message: messageInput.value
    };

    try {
        await updateContact(selectedContact, contactData);

        closeModal();

        // Atualizar contactos com os dados da BD
        contacts = await getContacts();

        // Limpar tabela antes para evitar dados duplicados
        tbody.innerHTML = "";

        displayContacts(contacts);

    } catch (error) {
        console.error("Erro ao atualizar contacto:", error);
        alert("Não foi possível atualizar o contacto.");
    }
});

// valida os novos dados(chamado ao submeter)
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

// cancelar e fechar modal
document.getElementById("cancel").addEventListener("click", () =>{
    closeModal()
    form.reset()
    clearFormErrors()
})



function clearFormErrors() {
    const formItems = [...form.querySelectorAll(".label-input")];

    formItems.forEach((formItem) => {
        formItem.classList.remove("error");

        const errorMessage = formItem.querySelector(".error-message");

        if (errorMessage) {
            errorMessage.textContent = "";
        }
    });
}