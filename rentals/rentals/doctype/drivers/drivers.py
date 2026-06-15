import frappe
from frappe.model.document import Document


class Drivers(Document):

    def before_save(self):
        self.full_name = self.first_name + " " + self.last_name

    def send_alert(self):
        print("Alert sent to driver: " + self.full_name)