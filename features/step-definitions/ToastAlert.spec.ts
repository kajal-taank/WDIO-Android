import { Given, When, Then } from '@wdio/cucumber-framework';
import ToastAlertPage from '../pageobjects/ToastAlert.page';
import { describe, test } from 'node:test';

describe ('Toast and alters test case', async()=>{
    

Given('Login Apidemos navigate to Apps-> Alert dialogs--> List dialogs', async () =>{
    
 await ToastAlertPage.NavigateListdialogs();
});

When('Go to the header title',async ()=>{
    await ToastAlertPage.GoHeaderTitle();
});
Then('Read the toast message succesfully', async()=>{
   const toastText = await ToastAlertPage.ReadToastMessage();
    console.log('Toast Text:', toastText);
    //await expect(toastText).toContain(expected);
})


// alter permission entry

Given ('Login Apidemos navigate to Apps-> Alert dialogs--> List dialogs-->Text Entry dialogs', async ()=>{
    await  ToastAlertPage.TextEntryDialogs();

});
When ('Fill all the credentials',async()=>{
    await ToastAlertPage.NameField();

});

Then('Then Click on successfully on Okay button', async ()=>{
    await ToastAlertPage.ClickOkayButton();
});

});