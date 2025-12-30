Feature: The Internet Guinea Pig Website

  Scenario Outline: Navigate to the custom adepter and perform the gestures

  given user navigate to view-> extended list-> custom adapter
  Then  user perform tap on first element
  Then  user perform long press on second element
  Then user swipe to third element and click
#  Then  user wait for an element to be displayed

   
  