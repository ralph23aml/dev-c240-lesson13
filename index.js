/**
 * Demo Node.js Application
 * 
 * This is a basic Node.js project with a simple placeholder function.
 */

/**
 * A placeholder function that demonstrates basic functionality
 * @param {string} name - The name to greet
 * @returns {string} A greeting message
 */
function greet(name) {
  return `Hello, ${name}!`;
}

/**
 * Main application entry point
 */
function main() {
  console.log('Welcome to demo_node!');
  console.log(greet('World'));
}

// Run the application if this file is executed directly
if (require.main === module) {
  main();
}

module.exports = { greet };
