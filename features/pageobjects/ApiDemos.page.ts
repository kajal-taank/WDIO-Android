//const gestures = require('../gestures'); // CommonJS style
import gestures from '../gestures';




import type { ChainablePromiseElement } from 'webdriverio';

console.log('🔥 ApiDemos.page.ts LOADED 🔥');




class ApiDemosPage {

  get appButton() {
    return $('~App');
  }

  get viewButton() {
    return $('android=new UiSelector().text("Views")');
  }

  get extendedListsButton() {
    return $('~Expandable Lists');
  }

  get customAdapterButton() {
    return $('~1. Custom Adapter');
  }

  get peopleNamesOption() {
    return $('android=new UiSelector().text("People Names")');
  }

  //get peopleNamesOption1() {
   // return $('android=new UiSelector().text("Arnold")');
 // }

 get firstElement(): ChainablePromiseElement {
   console.log('Finding first element...');
  return $('android=new UiSelector().text("Dog Names")');
}


get secondElement():ChainablePromiseElement  {
  return $('android=new UiSelector().text("Barry")');
}

get thirdElement(): ChainablePromiseElement  {
  return $('android=new UiSelector().text("Chuck")');
}

  async negivatetoCustomAdapter() {
    await this.appButton.waitForDisplayed();
    await this.appButton.click();

    await this.viewButton.waitForDisplayed();
    await this.viewButton.click();

    await this.extendedListsButton.waitForDisplayed();
    await this.extendedListsButton.click();

    await this.customAdapterButton.waitForDisplayed();
    await this.customAdapterButton.click();
  }

  async peopleNamesOptionDisplay() {
    await this.peopleNamesOption.waitForDisplayed();
    await this.peopleNamesOption.click();
  }

 async tapFirstElement() {
   const dogNamesElement = await $('android=new UiSelector().text("Dog Names")');

// Wait for the element to be visible before clicking
await dogNamesElement.waitForDisplayed({ timeout: 20000 });

// Optionally, scroll into view if it's not in the visible area
await dogNamesElement.scrollIntoView();

// Click the element
await dogNamesElement.click();
  }

 async longPressSecondElement(duration = 1500) {
  await gestures.longPress(this.secondElement, duration);
}


  async swipeToThirdElement() {
  const second = await this.secondElement;
  const third = await this.thirdElement;

  //await gestures.swipeElementToElement(second, third);
 // await gestures.tap(third);



 
}
}


export default new ApiDemosPage();
