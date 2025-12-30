import { Given, When, Then } from '@wdio/cucumber-framework';
import ApiDemosPage from '../pageobjects/ApiDemos.page';

Given('user navigate to view-> extended list-> custom adapter', async () => {
  await ApiDemosPage.negivatetoCustomAdapter();
  await ApiDemosPage.peopleNamesOptionDisplay();
});

Then('user perform tap on first element', async () => {
  await ApiDemosPage.tapFirstElement();
});

Then('user perform long press on second element', async () => {
  await ApiDemosPage.longPressSecondElement();
});

Then('user swipe to third element and click', async () => {
  await ApiDemosPage.swipeToThirdElement();
});
