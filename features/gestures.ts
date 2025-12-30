class Gestures {
  /**
   * Tap on an element
   * @param {ChainablePromise<WebdriverIO.Element>} element
   */

  
  async tap(element: any) {
    const el = await element; // always await
    await el.waitForDisplayed();
    await el.click();
  }

  /**
   * Long press on an element
   * @param {ChainablePromise<WebdriverIO.Element>} element
   * @param {number} duration duration in ms
   */
  async longPress(element : any, duration = 1500) {
    const el = await element;
    await el.waitForDisplayed();

    const { x, y } = await el.getLocation();
    const { width, height } = await el.getSize();
    const centerX = Math.floor(x + width / 2);
    const centerY = Math.floor(y + height / 2);

    await browser.performActions([
      {
        type: 'pointer',
        id: 'finger1',
        parameters: { pointerType: 'touch' },
        actions: [
          { type: 'pointerMove', duration: 0, x: centerX, y: centerY },
          { type: 'pointerDown', button: 0 },
          { type: 'pause', duration },
          { type: 'pointerUp', button: 0 },
        ],
      },
    ]);

    await browser.releaseActions();
  }

  /**
   * Swipe up on the screen
   * @param {number} duration duration in ms
   */
  async swipeUp(duration = 800) {
    const { width, height } = await browser.getWindowRect();
    const startX = Math.floor(width / 2);
    const startY = Math.floor(height * 0.8);
    const endY = Math.floor(height * 0.2);

    await browser.performActions([
      {
        type: 'pointer',
        id: 'finger1',
        parameters: { pointerType: 'touch' },
        actions: [
          { type: 'pointerMove', duration: 0, x: startX, y: startY },
          { type: 'pointerDown', button: 0 },
          { type: 'pause', duration },
          { type: 'pointerMove', duration, x: startX, y: endY },
          { type: 'pointerUp', button: 0 },
        ],
      },
    ]);

    await browser.releaseActions();
  }

  /**
   * Scroll to text (Android only)
   * @param {string} text
   * @returns {Promise<WebdriverIO.Element>}
   */
  async scrollToText(text :any) {
    const el = await $(
      `android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().text("${text}"))`
    );
    await el.waitForDisplayed();
    return el;
  }

  /**
   * Swipe from one element to another
   * @param {ChainablePromise<WebdriverIO.Element>} startElement
   * @param {ChainablePromise<WebdriverIO.Element>} endElement
   * @param {number} duration duration in ms
   */
  async swipeElementToElement(startElement : any, endElement : any, duration = 800) {
    const startEl = await startElement;
    const endEl = await endElement;

    await startEl.waitForDisplayed();
    await endEl.waitForDisplayed();

    const startLoc = await startEl.getLocation();
    const startSize = await startEl.getSize();
    const endLoc = await endEl.getLocation();
    const endSize = await endEl.getSize();

    const startX = Math.floor(startLoc.x + startSize.width / 2);
    const startY = Math.floor(startLoc.y + startSize.height / 2);
    const endX = Math.floor(endLoc.x + endSize.width / 2);
    const endY = Math.floor(endLoc.y + endSize.height / 2);

    await browser.performActions([
      {
        type: 'pointer',
        id: 'finger1',
        parameters: { pointerType: 'touch' },
        actions: [
          { type: 'pointerMove', duration: 0, x: startX, y: startY },
          { type: 'pointerDown', button: 0 },
          { type: 'pause', duration },
          { type: 'pointerMove', duration, x: endX, y: endY },
          { type: 'pointerUp', button: 0 },
        ],
      },
    ]);

    await browser.releaseActions();
  }
}

export default new Gestures();
