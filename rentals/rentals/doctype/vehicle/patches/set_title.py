import frappe
def execute():
    vehicles = frappe.get_all('vehicle', fields=['name', 'make', 'model', 'year'])
    for v in vehicles:
        vehicle = frappe.get_doc('Vehicle', v)
        title = f"{v.make} {v.model} ({v.year})"
        vehicle.set_title()
        vehicle.save()

        frappe.db.commit()