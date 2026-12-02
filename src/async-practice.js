function stopReel(id, ms) {
  return new Promise((resolve) =>
    setTimeout(() => {
      console.log("stopped", id);
      resolve(id);
    }, ms),
  );
}

async function spin() {
  console.time("spin");
  await stopReel(1, 500);
  await stopReel(2, 500);
  await stopReel(3, 500);
  console.log("win check");
  console.timeEnd("spin");
}

async function spinAll() {
  console.time("spin");
  await Promise.all([stopReel(1, 500), stopReel(2, 500), stopReel(3, 500)]);
  console.log("win check");
  console.timeEnd("spin");
}

function brokenReel(id) {
  return new Promise((resolve, reject) =>
    setTimeout(() => reject(new Error("reel " + id + " stuck")), 300),
  );
}

async function spinSafe() {
  try {
    await brokenReel(2);
    console.log("A");
  } catch (e) {
    console.log("B", e.message);
  }
  console.log("C");
}

async function spinUnsafe() {
  await brokenReel(3);
  console.log("D");
}

async function main() {
  try {
    await spinUnsafe();
    console.log("E");
  } catch (e) {
    console.log("F", e.message);
  }
}

spinUnsafe();
