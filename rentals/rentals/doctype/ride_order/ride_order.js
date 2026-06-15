frappe.ui.form.on("Ride Order", {
    refresh(frm) {

        if (frm.doc.status != "Accepted") {

            frm.add_custom_button("Accept", () => {

                frappe.show_alert("It Works");

                // change status
                frm.set_value("status", "Accepted");

                // save document
                frm.save();

            });

        }

    }
});