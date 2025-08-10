// Import the Browser class from the parent file.
// In a real project, the path would be relative to the file system, e.g., './browser'.
import { Browser } from "./Browser";

/**
 * The Chrome class inherits from the Browser class,
 * demonstrating the use of inheritance.
 */
class Chrome extends Browser {
  /**
   * Overrides the parent method to return the specific browser type.
   */
  browserType(): string {
    return "Chrome";
  }

  /**
   * Overrides the parent method to return the specific browser version.
   */
  browserVersion(): string {
    return "127.0.6533.72";
  }
 /**
   * A new method specific to the Chrome class.
   * This method logs a message to the console.
   */
  launchBrowser(): void {
    console.log(`Launching the ${this.browserType()} browser, version ${this.browserVersion()}...`);
  }
}

// Create an instance (object) of the Chrome class.
const myBrowser = new Chrome();

// Call the methods on the object to demonstrate inheritance and functionality.
myBrowser.launchBrowser();

// Log the specific type and version to the console.
console.log(`Browser Type: ${myBrowser.browserType()}`);
console.log(`Browser Version: ${myBrowser.browserVersion()}`);
