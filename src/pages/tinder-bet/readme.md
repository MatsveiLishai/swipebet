# Feature: Tinder Bet 

Tinder Bet is a new concept of swipeable interface for betting. 
User sees an infinite list of cards with bets, and can swipe right to accept the bet, or swipe left to reject it.
Usually, each card contains a single bet with a specific odd, team names. For live matches it should contain score and time and show live match translations instead of background. 
Occasionally, the list may contain banners with promotional content or express bets with multiple bets combined and better coefficients.

# Onboarding flow

When user opens the page for the first time he should see an onboarding UI with the following steps:
Step 1. Offer user 5 free bets to try the feature and ask if they want to make a bet or customize the feed.
Step 2. If user chooses to customize the feed offer top 10 leagues which have live events now. User may select multiple leagues or proceed to setting up the gambling level.
Step 3. Ask user to set up the gambling level. There are 3 options:
- casual (low risk bets, odds up to 1.5)
- regular (medium risk bets, odds up to 2.5) - default option
- pro (high risk bets, odds 2.5 and above)

User may skip the customization and start swiping through the bets. In this case the feed should be generated based on the most popular leagues and medium risk bets.

After the onboarding is completed user should see the main feed with swipeable cards.

There should be a button to open the customization menu again in case user wants to change the leagues or gambling level and setup bet size.

To setup bet size user should be able to choose one of the predefined options (5, 10, 20, 50, 100) or enter a custom amount. The amount should be validated against user's balance and minimum bet size.
User should be able to see the number of free bets left and use them to place bets without risking their own money.

By default the bet amount should not be set. I user doesn't have freebets for the tinder bets and bet amount is not set, the user should see an for to set the bet amount instead of feeds.

