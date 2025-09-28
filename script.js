document.addEventListener("DOMContentLoaded", () => {
  
  const form = document.getElementById("contactform");
  const feedback = document.getElementById("formFeedback");
  const sentList = document.getElementById("sentlist");
  const messagesUl = document.getElementById("messages");

  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // evitamos que recargue la página
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      feedback.textContent = "⚠️ Completa todos loos campos.";
      feedback.style.color = "red";
      feedback.style.display = "block";
      return;
    }
    const newContact = { name, email, message };
    try {
      const response = await fetch("http://localhost:3000/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newContact)
      });
      if (!response.ok) {
        throw new Error("Error saving contact");
      }
      feedback.textContent = "✅ Mensaje enviado con éxito)";
      feedback.style.color = "green";
      feedback.style.display = "block";
      
      const li = document.createElement("li");
      li.textContent = `${name} (${email}): ${message}`;
      messagesUl.appendChild(li);
      
      sentList.hidden = false;
      form.reset();

    } catch (error) {
      console.error("Error:", error);
      feedback.textContent = "Could not save message. Check server.";
      feedback.style.color = "red";
      feedback.style.display = "block";
    }
  });
});
