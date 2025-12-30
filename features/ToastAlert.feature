Feature: Automate the toast and pop-ups

Scenario Outline: login Apidemos and handle pop-ups and toast message 

Given Login Apidemos navigate to Apps-> Alert dialogs--> List dialogs
When Go to the header title
Then Read the toast message succesfully 


// for cancel dialog permission alter
@textEntry
Scenario Outline: for cancel dialog permission alter
 
 Given Login Apidemos navigate to Apps-> Alert dialogs--> List dialogs-->Text Entry dialogs
 When Fill all the credentials 
 Then Click on successfully on Okay button 