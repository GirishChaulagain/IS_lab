function railFenceEncrypt(text) {
  let top = "";
  let bottom = "";

  for (let i = 0; i < text.length; i++) {
    if (i % 2 === 0) {
      top += text[i];
    } else {
      bottom += text[i];
    }
  }

  return top + bottom;
}

function railFenceDecrypt(text) {
  const topLength = Math.ceil(text.length / 2);
  const top = text.slice(0, topLength);
  const bottom = text.slice(topLength);
  let result = "";
  let topIndex = 0;
  let bottomIndex = 0;

  for (let i = 0; i < text.length; i++) {
    if (i % 2 === 0) {
      result += top[topIndex];
      topIndex++;
    } else {
      result += bottom[bottomIndex];
      bottomIndex++;
    }
  }

  return result;
}

const input = document.getElementById("lab2-input");
const output = document.getElementById("lab2-output");
const roundtrip = document.getElementById("lab2-roundtrip");
const runButton = document.getElementById("lab2-run");
const sourceBlock = document.getElementById("lab2-source");

function selectedMode() {
  return document.querySelector('input[name="lab2-mode"]:checked').value;
}

function runCipher() {
  const text = input.value;
  const mode = selectedMode();

  if (text.length === 0) {
    output.textContent = "No input provided.";
  } else if (mode === "decrypt") {
    output.textContent = railFenceDecrypt(text);
  } else {
    output.textContent = railFenceEncrypt(text);
  }

  const encrypted = railFenceEncrypt(text);
  const decrypted = railFenceDecrypt(encrypted);
  if (decrypted === text) {
    roundtrip.textContent = "Round-trip check: PASS \u2014 encrypt then decrypt returns the original text.";
  } else {
    roundtrip.textContent = "Round-trip check: FAIL \u2014 the result did not match the original text.";
  }
}

runButton.addEventListener("click", runCipher);

sourceBlock.textContent = [railFenceEncrypt, railFenceDecrypt]
  .map((fn) => fn.toString())
  .join("\n\n");
