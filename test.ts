import { Log } from "./src";

async function test() {
  try {
    const response = await Log(
      "backend",
      "info",
      "service",
      "Logger working successfully"
    );

    console.log("Success:", response);
  } catch (error) {
    console.error("Error:", error);
  }
}

test();
