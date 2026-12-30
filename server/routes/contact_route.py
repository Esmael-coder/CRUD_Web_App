from flask import jsonify, request
from repository import contact_repository
from pydantic import ValidationError
from schema.contact_schema import ContactSchema

# TODO: implement data validation and error handling

def create_contact_route(app):

    @app.route("/contacts", methods=["GET"])
    def get_contacts():
        contacts = contact_repository.get_all_contacts()
        return jsonify(contacts), 200
    

    @app.route("/contacts/<contact_id>", methods=["GET"])
    def get_contact(contact_id):
        contact = contact_repository.get_contact_by_id(contact_id)
        if contact:
            return jsonify(contact), 200
        else:
            return jsonify({"errors": "Contact not found"}), 404
        

    @app.route("/contacts/register", methods=["POST"])
    def create_contact():
        try:
            contact = ContactSchema.model_validate(request.get_json())
            contact_repository.create_contact(contact.model_dump())
        except ValidationError as error:
            return jsonify({"erros": [item["msg"] for item in error.errors()]}), 400

        
    @app.route("/contacts/update/<contact_id>", methods=["PUT"])
    def update_contact(contact_id):
        try:
            new_contact = ContactSchema.model_validate(request.get_json())
            contact_from_db = contact_repository.get_contact_by_id(contact_id)
            if contact_from_db is None:
                return jsonify({"errors": "contact not found"}), 404
            response = contact_repository.update_contact(contact_id, new_contact.model_dump())
            if response == True:
                return jsonify({"erros": "Contact updated successfully"}), 200
            else:
                return jsonify({"errors": "Failed to update contact, try again"}), 500
            
        except ValidationError as error:
            return jsonify({"erros": [item["msg"] for item in error.errors()]}), 400

        
           
         

    @app.route("/contacts/delete/<contact_id>", methods=["DELETE"])
    def delete_contact(contact_id):
        contact = contact_repository.get_contact_by_id(contact_id)
        if not contact:
            return jsonify({"error": "Contact not found"}), 404
        
        response = contact_repository.delete_contact(contact_id)
        if response == True:
            return jsonify({"message": "Contact deleted successfully"}), 200
        else:
            return jsonify({"error": "Failed to delete contact, try again"}), 500    