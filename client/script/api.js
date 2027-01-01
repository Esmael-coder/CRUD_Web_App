
//TODO: alterar tratamento de erros e apresentação das mensagens de erro para o usuário
const API_BASE_URL = "http://localhost:5152";
let messageTimeout;

const showApiMessage = (message) => {
    const messageDiv = document.getElementById("api-message");
    messageDiv.textContent = message;
    messageDiv.classList.add("visible");
    window.clearTimeout(messageTimeout);
    messageTimeout = window.setTimeout(() => messageDiv.classList.remove("visible"), 4000);
};

export const getContacts = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/contacts`);
        if (response.status === 500) {
            
        }
        const data = await response.json();
        return data;
    } catch (error) {
        showApiMessage("ocorreu um erro ao carregar contatos.");
        return;
    }   
};


export const createContact = async (contact) => {
    try {
        const response = await fetch(`${API_BASE_URL}/contacts/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(contact)
        });

        if (!response.ok) {
            const errorMessage = await response.json();
            if(errorMessage.type === "validation_error") {
                showApiMessage("Dados inválidos");
            } else if(errorMessage.type === "server_error") {
                showApiMessage("Erro no servidor. Por favor, tente novamente mais tarde.");
            } else if(errorMessage.type === "conflict") {
                showApiMessage("Não é possível criar contato. Esse contacto já existe.");
            }
            return;
        }

        showApiMessage("Salvo com sucesso!")
        
    } catch (error) {
        showApiMessage("Ocorreu um erro ao criar contato.")
        return;
    }
}

export const updateContact = async (contactId, updatedContact) => {
    try {
        const response = await fetch(`${API_BASE_URL}/contacts/update/${contactId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedContact)
        });

        if (!response.ok) {
            const errorMessage = await response.json();
            if(errorMessage.type === "validation_error") {
                showApiMessage("Dados inválidos");
            } else if(errorMessage.type === "server_error") {
                showApiMessage("Erro no servidor.");
            } else if(response.status === 404) {
                showApiMessage(errorMessage.type);
                return;
            } else if(errorMessage.type === "conflict") {
                showApiMessage("Não é possível criar contato. Esse contacto já existe.");
                return;
            }
        }
        
        showApiMessage("Contato atualizado com sucesso!");

    } catch (error) {
        showApiMessage("Ocorreu um erro ao atualizar contacto");
        return;
    }
}

export const deleteContact = async (contactId) => {
    try {
        const response = await fetch(`${API_BASE_URL}/contacts/delete/${contactId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            const errorMessage = await response.json();
            if(errorMessage.type === "server_error") {
                showApiMessage("Erro no servidor. Por favor, tente novamente mais tarde.");
            } else if(response.status === 404) {
                showApiMessage(errorMessage.type);
                return;
            }
        }
        
        showApiMessage("Contato deletado com sucesso!");

    } catch (error) {
        showApiMessage("Erro ao deletar contato.");
        return;
    }
}