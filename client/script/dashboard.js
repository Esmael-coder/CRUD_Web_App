import { contacts } from "./constants.js";
import { getContacts} from "./api.js";
const tbody = document.getElementById("table-body")

window.onload = async () => {
    const contacts = await getContacts();
    contacts.forEach((contact) => {
        console.log(contact);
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
        deleteButton.onclick = () => deleteContact(contact.id);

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