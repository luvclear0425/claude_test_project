export function greet(name: string): string {
  return `Hello, ${name}!`;
}

function main() {
  const message = greet("World");
  console.log(message);
}

main();
