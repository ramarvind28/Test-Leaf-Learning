/**
 * Defines a generic Browser class with methods to get its type and version.
 * This class is exported so it can be imported by other files.
 */
export class Browser {
  /**
   * Returns the type of the browser.
   * @returns {string} The browser type.
   */
  browserType(): string {
    return "Generic Browser";
  }

  /**
   * Returns the version of the browser.
   * @returns {string} The browser version.
   */
  browserVersion(): string {
    return "1.0";
  }
}