// 1. Esperamos a que el documento cargue antes de ejecutar el JS
document.addEventListener("DOMContentLoaded", () => {
  
  // 2. Obtenemos referencias a los elementos del formulario
  const form = document.getElementById("contactform");
  const feedback = document.getElementById("formFeedback");
  const sentList = document.getElementById("sentlist");
  const messagesUl = document.getElementById("messages");

  // 3. Escuchamos el evento de enviar formulario
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // evitamos que recargue la página

    // 4. Obtenemos los valores de los inputs
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // 5. Validación simple
    if (!name || !email || !message) {
      feedback.textContent = "⚠️ Completa todos loos campos.";
      feedback.style.color = "red";
      feedback.style.display = "block";
      return;
    }

    // 6. Creamos el objeto a guardar
    const newContact = { name, email, message };

    try {
      // 7. Guardamos el contacto en db.json (usando JSON Server en http://localhost:3000/contacts)
      const response = await fetch("http://localhost:3000/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newContact)
      });

      if (!response.ok) {
        throw new Error("Error saving contact");
      }
      

      // 8. Mostramos confirmación
      feedback.textContent = "✅ Mensaje enviado con éxito)";
      feedback.style.color = "green";
      feedback.style.display = "block";
      
      

      // 9. Mostramos el mensaje en la lista
      const li = document.createElement("li");
      li.textContent = `${name} (${email}): ${message}`;
      messagesUl.appendChild(li);

      // 10. Mostramos la sección de mensajes enviados
      sentList.hidden = false;

      // 11. Reiniciamos formulario
      form.reset();

    } catch (error) {
      console.error("Error:", error);
      feedback.textContent = "Could not save message. Check server.";
      feedback.style.color = "red";
      feedback.style.display = "block";
    }
  });
});
