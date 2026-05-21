let socket;

let currentRoom = "";

function joinChat() {

  const username =
    document.getElementById("name").value;

  const room =
    document.getElementById("room").value || "main";

  currentRoom = room;

  socket = new WebSocket(
    "wss://robots-college-ant-leaf.trycloudflare.com/ws/" + room
  );

  socket.onopen = () => {

    socket.send(JSON.stringify({
      username: username
    }));

    document.querySelector(".join-screen")
      .classList.add("hidden");

    document.querySelector(".chat-screen")
      .classList.remove("hidden");

    document.getElementById("roomName")
      .innerText = room;
  };

  socket.onmessage = (event) => {

    const data = JSON.parse(event.data);

    const messages =
      document.getElementById("messages");

    const div =
      document.createElement("div");

    div.classList.add("message");

    if (data.type === "chat") {

      div.innerHTML = `
        <div class="chat-bubble">
          <b>${data.username}</b><br>
          ${data.message}
        </div>
      `;

    } else {

      div.innerHTML = `
        <div class="system">
          ${data.message}
        </div>
      `;
    }

    messages.appendChild(div);

    messages.scrollTop =
      messages.scrollHeight;
  };

  socket.onclose = () => {

    alert("Disconnected from server");
  };
}

function sendMessage() {

  const input =
    document.getElementById("messageInput");

  if (!input.value) return;

  socket.send(input.value);

  input.value = "";
}

document.addEventListener("keydown", (e) => {

  if (e.key === "Enter") {

    if (!document.querySelector(".chat-screen")
      .classList.contains("hidden")) {

      sendMessage();
    }
  }
});