from flask import jsonify, request
from repository import contact_repository
from pydantic import ValidationError
from schema.contact_schema import ContactSchema

# TODO: implement data validation and error handling
# TODO: implementar logging para registrar o erro

def create_contact_route(app):

    server_error_response = {"type": "server_error"}

    @app.route("/contacts", methods=["GET"])
    def get_contacts():
        try:
            contacts = contact_repository.get_all_contacts()
            return jsonify(contacts), 200
        except Exception as error:
            return jsonify(server_error_response), 500
    

    @app.route("/contacts/<contact_id>", methods=["GET"])
    def get_contact(contact_id):
        try:
            contact = contact_repository.get_contact_by_id(contact_id)
            if contact:
                return jsonify(contact), 200
            else:
                return jsonify({"errors": "Contact not found"}), 404
        except Exception as error:
            return jsonify(server_error_response), 500

    @app.route("/contacts/register", methods=["POST"])
    def create_contact():
        try:
            if exists_by_email(request.get_json().get("email")):
                return jsonify({"type": "conflict"}), 409
            contact = ContactSchema.model_validate(request.get_json())
            contact_repository.create_contact(contact.model_dump())
            return jsonify({"message": "Contact created successfully"}), 201
        except ValidationError as error:
            return jsonify({"type": "validation_error"}), 400

        except Exception as error:
            return jsonify(server_error_response), 500

        
    @app.route("/contacts/update/<contact_id>", methods=["PUT"])
    def update_contact(contact_id):
        try:
            new_contact = ContactSchema.model_validate(request.get_json())

            if not check_contact_exists(contact_id):
                return jsonify({"type": "contact not found"}), 404
            
            # verifica já existe outro contato com o mesmo email, e se o id do contato encontrado é diferente do id do contato que está sendo atualizado
            if exists_by_email(new_contact.email) and contact_repository.get_contact_by_email(new_contact.email)["id"] != int(contact_id):
                return jsonify({"type": "conflict"}), 409

            contact_repository.update_contact(contact_id, new_contact.model_dump())
            return jsonify({"message": "Contact updated successfully"}), 200
            
        except ValidationError as error:
            return jsonify({"type": "validation_error"}), 400

        except Exception as error:
            return jsonify(server_error_response), 500

        
           
         

    @app.route("/contacts/delete/<contact_id>", methods=["DELETE"])
    def delete_contact(contact_id):
        try:
            if not check_contact_exists(contact_id):
                return jsonify({"type": "contact not found"}), 404
            
            contact_repository.delete_contact(contact_id)
            return jsonify({"message": "Contact deleted successfully"}), 200

        except Exception as error:
            return jsonify(server_error_response), 500

    def check_contact_exists(contact_id):
        contact = contact_repository.get_contact_by_id(contact_id)
        return contact is not None

    def exists_by_email(email):
        contact = contact_repository.get_contact_by_email(email)
        return contact is not None     