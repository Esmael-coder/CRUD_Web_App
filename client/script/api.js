
//TODO: alterar tratamento de erros e apresentação das mensagens de erro para o usuário
const API_BASE_URL = "http://localhost:5152";

export const getContacts = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/contacts`);
        if (!response.ok) {
            throw new Error('Failed to fetch contacts');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching contacts:', error);
        throw error;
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

        const data = await response.json();
        if (!response.ok) {
            const errorMessage = data.message || 'Failed to create contact';
            return { message: errorMessage };
        }
        return data;

    } catch (error) {
        console.error('Error creating contact:', error);
        throw error;
    }
}

export const updateContact = async (contactId, updatedContact) => {
    try {
        const response = await fetch(`${API_BASE_URL}contacts/${contactId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedContact)
        });

        const data = await response.json();
        if (!response.ok) {
            const errorMessage = data.message || 'Failed to update contact';
            return { message: errorMessage };
        }
        return data;

    } catch (error) {
        console.error('Error updating contact:', error);
        throw error;
    }
}

export const deleteContact = async (contactId) => {
    try {
        const response = await fetch(`/api/contacts/${contactId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Failed to delete contact');
        }
        return { message: 'Contact deleted successfully' };

    } catch (error) {
        console.error('Error deleting contact:', error);
        throw error;
    }
}