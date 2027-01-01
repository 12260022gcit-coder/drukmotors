const form = document.getElementById("customerForm");
const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");
 
form.addEventListener("submit", async function (event) {
    event.preventDefault();
 
    message.textContent = "";
    message.className = "";
 
    const customer = {
        full_name: document.getElementById("fullName").value.trim(),
        gender: document.getElementById("gender").value,
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        address: document.getElementById("address").value.trim(),
        order_reference: document.getElementById("orderId").value.trim()
    };
 
    if (
        !customer.full_name ||
        !customer.email ||
        !customer.phone ||
        !customer.address ||
        !customer.order_reference
    ) {
        showMessage("Please fill in all required fields.", "error");
        return;
    }
 
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 
    if (!emailPattern.test(customer.email)) {
        showMessage("Please enter a valid email address.", "error");
        return;
    }
 
    const phonePattern = /^\+?[0-9][0-9\s-]{6,19}$/;
 
    if (!phonePattern.test(customer.phone)) {
        showMessage("Please enter a valid phone number.", "error");
        return;
    }
 
    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";
 
    try {
        const response = await fetch("/api/customers", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(customer)
        });
 
        const result = await response.json();
 
        if (!response.ok) {
            throw new Error(
                result.error || "Unable to save customer information."
            );
        }
 
        showMessage(
            `Information submitted successfully! Customer ID: ${result.customer_id}`,
            "success"
        );
 
        form.reset();
 
    } catch (error) {
        showMessage(error.message, "error");
 
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Information";
    }
});
 
function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}
