document.getElementById("conductForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = {
    name: document.getElementById("name").value,
    rollNo: document.getElementById("rollNo").value,
    department: document.getElementById("department").value,
    reason: document.getElementById("reason").value,
    date: document.getElementById("date").value
  };

  const messageElement = document.getElementById("message");
  messageElement.textContent = "Submitting...";

  try {
    const response = await fetch("http://localhost:5000/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    const result = await response.json();
    if (response.ok) {
      messageElement.textContent = result.message || "Form submitted successfully!";
      messageElement.style.color = "green";
      document.getElementById("conductForm").reset();
    } else {
      messageElement.textContent = result.message || "Failed to submit form.";
      messageElement.style.color = "red";
    }
  } catch (error) {
    messageElement.textContent = "Error: Could not connect to the server.";
    messageElement.style.color = "red";
  }
});
