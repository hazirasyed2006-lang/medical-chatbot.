function sendMessage() {
    let input = document.getElementById("userInput").value;
    let chatBox = document.getElementById("chatBox");

    if (input === "") return;

    chatBox.innerHTML += `<p class='user'><b>You:</b> ${input}</p>`;

    let reply = doctorReply(input.toLowerCase());

    setTimeout(() => {
        chatBox.innerHTML += `<p class='bot'><b>Doctor:</b> ${reply}</p>`;
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 1000);

    document.getElementById("userInput").value = "";
}

function doctorReply(message) {
    if (message.includes("fever")) {
        return "fever ah? serii nalla rest eduthuko.... hot water kudichitae iru. Please stay hydrated and avoid cold food. Would you like to book an appointment?";
    }
    else if (message.includes("headache")) {
        return "Headaches can occur due to stress or dehydration. Take rest and drink water. Is the pain severe?";
    }
    else if (message.includes("chest pain")) {
        return "Chest pain should not be ignored. I strongly recommend booking an appointment with our cardiologist immediately.";
    }
    else if (message.includes("yes") || message.includes("ama")) {
        return "serii unaku fever na athukaana doctor irupaanga. avangala poitu meet pannu seriya.You'r not alone. I'm here to support you. Would you like to talk more?";
    }
    else {
        return "Thank you for sharing.Could you please explain your symptoms a little more?";
    }
}

function bookAppointment() {
    let name = document.getElementById("patientName").value;
    let date = document.getElementById("appointmentDate").value;
    let doctor = document.getElementById("doctor").value;

    if (name === "" || date === "" || doctor === "Select Doctor") {
        document.getElementById("appointmentStatus").innerText = "⚠ Please fill all details.";
        return;
    }

    document.getElementById("appointmentStatus").innerText =
        `✅ Appointment confirmed for ${name} with ${doctor} on ${date}.`;
}
