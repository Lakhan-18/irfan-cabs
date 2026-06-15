import frappe
from frappe.website.website_generator import WebsiteGenerator

class Vehicle(WebsiteGenerator):
    website = frappe._dict(
        condition_field="is_published",
        route_field="route",
    )

    def get_context(self, context):
        context.no_cache = 1