function buildKey(positions) {
  let key = 0;
  for (const position of positions) {
    key |= 1 << position;
  }
  return key;
}

function caesarShift(text, key, decrypt) {
  const shift = key % 26;
  const direction = decrypt ? -shift : shift;
  let result = "";

  for (const char of text) {
    const code = char.charCodeAt(0);

    if (code >= 65 && code <= 90) {
      result += String.fromCharCode(((code - 65 + direction + 26) % 26) + 65);
    } else if (code >= 97 && code <= 122) {
      result += String.fromCharCode(((code - 97 + direction + 26) % 26) + 97);
    } else {
      result += char;
    }
  }

  return result;
}

function formatBinary(key) {
  return key.toString(2).padStart(8, "0");
}

const input = document.getElementById("lab1-input");
const bitBoxes = Array.from(document.querySelectorAll('input[name="lab1-bit"]'));
const keySummary = document.getElementById("lab1-key-summary");
const output = document.getElementById("lab1-output");
const roundtrip = document.getElementById("lab1-roundtrip");
const runButton = document.getElementById("lab1-run");
const sourceBlock = document.getElementById("lab1-source");

function selectedPositions() {
  return bitBoxes.filter((box) => box.checked).map((box) => Number(box.value));
}

function updateKeySummary() {
  const key = buildKey(selectedPositions());
  keySummary.textContent = `Binary: ${formatBinary(key)} \u00a0 Decimal: ${key} (shift ${key % 26})`;
}

function selectedMode() {
  return document.querySelector('input[name="lab1-mode"]:checked').value;
}

function runCipher() {
  const text = input.value;
  const key = buildKey(selectedPositions());
  const mode = selectedMode();

  if (text.length === 0) {
    output.textContent = "No input provided.";
  } else {
    output.textContent = caesarShift(text, key, mode === "decrypt");
  }

  const encrypted = caesarShift(text, key, false);
  const decrypted = caesarShift(encrypted, key, true);
  if (decrypted === text) {
    roundtrip.textContent = "Round-trip check: PASS \u2014 encrypt then decrypt returns the original text.";
  } else {
    roundtrip.textContent = "Round-trip check: FAIL \u2014 the result did not match the original text.";
  }
}

bitBoxes.forEach((box) => box.addEventListener("change", updateKeySummary));
runButton.addEventListener("click", runCipher);

sourceBlock.textContent = [buildKey, caesarShift].map((fn) => fn.toString()).join("\n\n");
updateKeySummary();
