from pydantic import BaseModel, EmailStr, model_validator
import re

class ContactSchema(BaseModel):
    name: str
    email: EmailStr
    phone: str
    company: str
    message: str

    @model_validator(mode="after")
    def validate_contact(self):
        if not self.name.strip():
            raise ValueError("Name is required")

        email_regex = r"^[^\s@]+@[^\s@]+\.[^\s@]+$"

        if not self.email.strip():
            raise ValueError("email is required")
        elif not re.match(email_regex, self.email):
            raise ValueError("Invalid email format")

        phone_regex = r"^\d{3}(?:\s?\d{3}){2}$"

        if not self.phone.strip():
            raise ValueError("Phone is required")
        elif not re.match(phone_regex, self.phone):
            raise ValueError("invalid phone format")

        if not self.company.strip():
            raise ValueError("company name is required")
        elif len(self.company) > 50:
            raise ValueError("company max caracter: 50")

        if not self.message.strip():
            raise ValueError("Message is required")
        elif len(self.message) > 100:
            raise ValueError("message max caracter: 100")

        return self
