import { TIMEOUT } from "node:dns";
import dotenv from 'dotenv';
import { env } from "node:process";
dotenv.config();




class ToastAlertPage{

    

    get app() {
        return $('~App');
    }

    get AlertDialogs (){
        return $('~Alert Dialogs');
    }

    get ListDialog(){
        return $('~List dialog');
    }

    get HeaderTitle(){
        return $('android=new UiSelector().text("Command one")');
    }

    get ToastMessage(){
        return $('android.widget.TextView');

    }

    get TextEntry (){
        return $('android=new UiSelector().resourceId("io.appium.android.apis:id/text_entry_button")');
    }

    get NameInput(){
        return $('android=new UiSelector().resourceId("io.appium.android.apis:id/username_edit")');
    }

    get PasswordInput(){
        return $('android=new UiSelector().resourceId("io.appium.android.apis:id/password_edit")');
    }
     
    get OkayButton(){
        return $('android=new UiSelector().resourceId("android:id/button1")');
    }

    async NavigateListdialogs(){
     
       await this.app.waitForDisplayed();
        await this.app.click();

        await this.AlertDialogs.waitForDisplayed();
        await this.AlertDialogs.click();

        await this.ListDialog.waitForDisplayed();
        await this.ListDialog.click();
        
       
    }

    async GoHeaderTitle()
{
     await this.HeaderTitle.waitForDisplayed();
        await this.HeaderTitle.click();

}
    async ReadToastMessage(){
        await this.ToastMessage.waitForDisplayed({timeout:5000});
        await this.ToastMessage.getAttribute('name');
    }

// for permission alters

async TextEntryDialogs(){
 await this.TextEntry.waitForDisplayed();
 await this.TextEntry.click();
}

async NameField(){
    await this.NameInput.waitForDisplayed();
    await this.NameInput.setValue(`${process.env.NAME}`);
    await this.PasswordInput.setValue(`${process.env.PASSWORD}`);
}

async ClickOkayButton(){
    await this.OkayButton.waitForDisplayed();
    await this.OkayButton.click();
}


}
export default new ToastAlertPage();


