from flask import jsonify, request
from repository import contact_repository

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
            return jsonify({"error": "Contact not found"}), 404
        

    @app.route("/contacts/register", methods=["POST"])
    def create_contact():
        request_data = request.get_json()
        if not request_data:
            return jsonify({"error": "invalid data"}), 400

        response = contact_repository.create_contact(request_data)
        if response == True:
            return jsonify({"message": "Contact created successfully"}), 201
        else:
            return jsonify({"error": "Failed to create contact, try again"}), 500
        

    @app.route("/contacts/update/<contact_id>", methods=["PUT"])
    def update_contact(contact_id):
        request_data = request.get_json()
        if not request_data:
            return jsonify({"error": "invalid data"}), 400
        contact = contact_repository.get_contact_by_id(contact_id)
        if not contact:
            return jsonify({"error": "Contact not found"}), 404
        
        response = contact_repository.update_contact(contact_id, request_data)
        if response == True:
            return jsonify({"message": "Contact updated successfully"}), 200
        else:
            return jsonify({"error": "Failed to update contact, try again"}), 500   
         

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