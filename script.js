function simulate() {
    const states = document.getElementById("states").value
      .split(",")
      .map(s => s.trim());
  
    const start = document.getElementById("start").value.trim();
  
    const accept = document.getElementById("accept").value
      .split(",")
      .map(s => s.trim());
  
    const input = document.getElementById("inputString").value;
  
    const transitionsRaw = document.getElementById("transitions").value.split("\n");
  
    let transitions = {};
  
    transitionsRaw.forEach(line => {
      let [left, right] = line.split("=");
      if (!left || !right) return;
  
      let [state, symbol] = left.split(",");
      state = state.trim();
      symbol = symbol.trim();
      right = right.trim();
  
      if (!transitions[state]) transitions[state] = {};
      transitions[state][symbol] = right;
    });
  
    let currentState = start;
    let stepsDiv = document.getElementById("steps");
    stepsDiv.innerHTML = "";
  
    for (let i = 0; i < input.length; i++) {
      let symbol = input[i];
  
      let step = document.createElement("div");
      step.innerText = `${currentState} → (${symbol})`;
  
      stepsDiv.appendChild(step);
  
      if (!transitions[currentState] || !transitions[currentState][symbol]) {
        document.getElementById("result").innerText = "Rejected";
        drawGraph(states, transitions, start, accept);
        return;
      }
  
      currentState = transitions[currentState][symbol];
      step.innerText += ` → ${currentState}`;
    }
  
    document.getElementById("result").innerText =
      accept.includes(currentState) ? "Accepted" : "Rejected";
  
    drawGraph(states, transitions, start, accept);
  }
  
  
  function drawGraph(states, transitions, start, accept) {
    const container = document.getElementById("network");
    container.innerHTML = "";
  
    let nodes = [];
    let edges = [];
  
    states.forEach(state => {
      nodes.push({
        id: state,
        label: state,
        color: accept.includes(state) ? "#ec4899" : "#fbcfe8",
        borderWidth: state === start ? 4 : 1
      });
    });
  
    for (let from in transitions) {
      for (let symbol in transitions[from]) {
        edges.push({
          from: from,
          to: transitions[from][symbol],
          label: symbol,
          arrows: "to",
          smooth: {
            type: "curvedCW",
            roundness: 0.25
          }
        });
      }
    }
  
    new vis.Network(container, {
      nodes: nodes,
      edges: edges
    }, {
      physics: {
        enabled: true
      }
    });
  }