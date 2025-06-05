// MQTT Broker Configuration
const brokerUrl = "wss://303f5b3b21914c309665d6d69be019d2.s1.eu.hivemq.cloud:8884/mqtt"; // Secure WebSocket URL

const topic = "carmode"; // Replace with your MQTT topic

const options = {
    username: "hivemq.webclient.1737129690206", // Replace with your HiveMQ Cloud username
    password: "bB:8*gxWLC3GMr27av$&", // Replace with your HiveMQ Cloud password
  };
  
  const client = mqtt.connect(brokerUrl, options);

// Connect to the MQTT Broker
// const client = mqtt.connect(brokerUrl);


client.on("connect", () => {
  console.log("Connected to MQTT Broker!");
});

client.on("error", (err) => {
  console.error("Connection error: ", err);
});

// Function to send commands
function sendCommand(command) {
  if (client.connected) {
    client.publish(topic, command);
    console.log(`Command sent: ${command}`);
  } else {
    console.error("MQTT not connected!");
  }
}


// Function to set car mode
function setMode(mode) {
    if (client.connected) {
      client.publish("car/mode", mode);
      console.log(`Mode set to: ${mode}`);
      toggleModeButtons(mode);
    } else {
      console.error("MQTT not connected!");
    }
  }

  // Toggle visibility of mode buttons
  function toggleModeButtons(mode) {
    document.getElementById("remoteControlButtons").style.display = mode === "remote" ? "block" : "none";
    document.getElementById("lineFollowingButtons").style.display = mode === "line" ? "block" : "none";
    document.getElementById("mazeSolvingButtons").style.display = mode === "maze" ? "block" : "none";
  }

  // Function to set car direction
  function setDirection(direction) {
    if (client.connected) {
      client.publish("car/mode/remote/direction", direction);
      console.log(`Direction set to: ${direction}`);
    } else {
      console.error("MQTT not connected!");
    }
  }

  // Function to start line following
  function startLineFollowing() {
    if (client.connected) {
      client.publish("car/mode/line", "start");
      console.log("Line following started");
    } else {
      console.error("MQTT not connected!");
    }
  }

  // Function to stop line following
  function stopLineFollowing() {
    if (client.connected) {
      client.publish("car/mode/line", "stop");
      console.log("Line following stopped");
    } else {
      console.error("MQTT not connected!");
    }
  }

  // Function to start maze solving
  function startMazeSolving() {
    if (client.connected) {
      client.publish("car/mode/maze", "start");
      console.log("Maze solving started");
    } else {
      console.error("MQTT not connected!");
    }
  }

  // Function to stop maze solving
  function stopMazeSolving() {
    if (client.connected) {
      client.publish("car/mode/maze", "stop");
      console.log("Maze solving stopped");
    } else {
      console.error("MQTT not connected!");
    }
  }

  const speedSlider = document.getElementById('speedSlider');
speedSlider.addEventListener('input', () => {
  const speed = speedSlider.value;
  client.publish('car/speed', speed.toString());
});

/* <script>
// MQTT Configuration
const brokerUrl = "wss://303f5b3b21914c309665d6d69be019d2.s1.eu.hivemq.cloud:8884/mqtt";
const options = {
  username: "your-username", // Replace with your HiveMQ Cloud username
  password: "your-password", // Replace with your HiveMQ Cloud password
};

const client = mqtt.connect(brokerUrl, options);

// MQTT Connection Events
client.on("connect", () => {
  console.log("Connected to MQTT broker!");
});

client.on("error", (error) => {
  console.error("Connection error: ", error);
});

client.on("close", () => {
  console.log("Connection closed!");
});

// Function to set car mode
function setMode(mode) {
  if (client.connected) {
    client.publish("car/mode", mode);
    console.log(`Mode set to: ${mode}`);
    toggleModeButtons(mode);
  } else {
    console.error("MQTT not connected!");
  }
}

// Toggle visibility of mode buttons
function toggleModeButtons(mode) {
  document.getElementById("remoteControlButtons").style.display = mode === "remote" ? "block" : "none";
  document.getElementById("lineFollowingButtons").style.display = mode === "line" ? "block" : "none";
  document.getElementById("mazeSolvingButtons").style.display = mode === "maze" ? "block" : "none";
}

// Function to set car direction
function setDirection(direction) {
  if (client.connected) {
    client.publish("car/remote/direction", direction);
    console.log(`Direction set to: ${direction}`);
  } else {
    console.error("MQTT not connected!");
  }
}

// Function to start line following
function startLineFollowing() {
  if (client.connected) {
    client.publish("car/line", "start");
    console.log("Line following started");
  } else {
    console.error("MQTT not connected!");
  }
}

// Function to stop line following
function stopLineFollowing() {
  if (client.connected) {
    client.publish("car/line", "stop");
    console.log("Line following stopped");
  } else {
    console.error("MQTT not connected!");
  }
}

// Function to start maze solving
function startMazeSolving() {
  if (client.connected) {
    client.publish("car/maze", "start");
    console.log("Maze solving started");
  } else {
    console.error("MQTT not connected!");
  }
}

// Function to stop maze solving
function stopMazeSolving() {
  if (client.connected) {
    client.publish("car/maze", "stop");
    console.log("Maze solving stopped");
  } else {
    console.error("MQTT not connected!");
  }
} */
