const line =
  "Your session has expired. So did your chance to say the thing you finally found the words for.";

if (line.length < 1 || line.length > 199 || line.includes("\n")) {
  throw new Error("line must be 1-199 chars on one line");
}

console.log(line);
