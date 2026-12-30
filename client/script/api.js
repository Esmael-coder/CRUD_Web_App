
//TODO: alterar tratamento de erros e apresentação das mensagens de erro para o usuário
const API_BASE_URL = "http://localhost:5152";

export const getContacts = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/contacts`);
        if (response.status === 500) {
            
        }
        const data = await response.json();
        return data;
    } catch (error) {
        alert("Erro ao buscar contatos. Por favor, verifique sua conexão com a internet.");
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
                window.alert("Dados inválidos");
            } else if(errorMessage.type === "server_error") {
                window.alert("Erro no servidor. Por favor, tente novamente mais tarde.");
            }
            return 
        }

        const data = await response.json();
        return data;
        
    } catch (error) {
        window.alert("Erro ao criar contato. Por favor, verifique sua conexão com a internet.");
    }
}

export const updateContact = async (contactId, updatedContact) => {
    try {
        const response = await fetch(`${API_BASE_URL}contacts/update/${contactId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedContact)
        });

        if (!response.ok) {
            const errorMessage = await response.json();
            if(errorMessage.type === "validation_error") {
                window.alert("Dados inválidos");
            } else if(errorMessage.type === "server_error") {
                window.alert("Erro no servidor. Por favor, tente novamente mais tarde.");
            } else if(response.status === 404) {
                window.alert(errorMessage.type);
                return;
            }
        }
        
        window.alert("Contato atualizado com sucesso!");

    } catch (error) {
        window.alert("Erro ao atualizar contato. Por favor, verifique sua conexão com a internet.");
        throw error;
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
                window.alert("Erro no servidor. Por favor, tente novamente mais tarde.");
            } else if(response.status === 404) {
                window.alert(errorMessage.type);
                return;
            }
        }
        
        window.alert("Contato deletado com sucesso!");

    } catch (error) {
        window.alert("Erro ao deletar contato. Por favor, verifique sua conexão com a internet.");
    }
}