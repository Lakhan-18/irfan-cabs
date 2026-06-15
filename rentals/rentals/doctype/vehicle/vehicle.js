frappe.ui.form.on("Vehicle", {
    refresh(frm) {
        frm.add_custom_button(__("Get Summary"), function() {
            frappe.msgprint({
                title: __("Vehicle Summary"),
                message: `Here is your summary:<br><br>
                <b>Make:</b> ${frm.doc.make}<br>
                <b>Model:</b> ${frm.doc.model}<br>
                <b>Year:</b> ${frm.doc.year}<br>
                <b>License Plate:</b> ${frm.doc.license_plate}<br>
                <b>Status:</b> ${frm.doc.status}<br>
                <b>Condition:</b> ${frm.doc.condition}`,
                indicator: "green"
            });
        });
    },

    make(frm) {
        set_title(frm);
    },

    model(frm) {
        set_title(frm);
    },

    year(frm) {
        set_title(frm);
    },

    get_summary(frm) {
        frappe.msgprint({
            title: __("Vehicle Summary"),
            message: `Here is your summary:<br><br>
            <b>Make:</b> ${frm.doc.make}<br>
            <b>Model:</b> ${frm.doc.model}<br>
            <b>Year:</b> ${frm.doc.year}<br>
            <b>License Plate:</b> ${frm.doc.license_plate}<br>
            <b>Status:</b> ${frm.doc.status}<br>
            <b>Condition:</b> ${frm.doc.condition}`,
            indicator: "green"
        });
    },   // ← INSIDE the block

});  // ← closing here

function set_title(frm) {
    if (frm.doc.make && frm.doc.model && frm.doc.year) {
        frm.set_value(
            "title",
            `${frm.doc.make} ${frm.doc.model} (${frm.doc.year})`
        );
    }
}