We need to create a ATM LLD which can fulfill this requirement:
1) Withdraw cash
2) Check Balance
3) Deposit Cash
4) View Transaction history
5) Support multi users
6) Authenticate useres via PIN


#So, we do have 3 classes
1) Atm -> Manages overall Atm opetations
2) Account -> handle each user account information
3) AtmController -> Interact between atm and user. Handle all opetation. So this need Atm and account info 