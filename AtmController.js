export class AtmController {
  constructor(atm) {
    this.atm = atm;
    this.currentAccount = null;
  }

  authenticate(accountNumber, pin) {
    const acccount = this.atm.getAccount(accountNumber);
    if (!acccount || !acccount.verifyPin(pin)) {
      throw new Error(
        "Authentication Failed or invalid account number of pin. Please try again",
      );
    }
    this.currentAccount = acccount;
    console.log(`Welcome, Account number ${acccount.accountNumber}`);
  }

  withdraw(amount) {
    if (!this.currentAccount) {
      throw new Error("Not authenticated");
    }
    if (amount > this.atm.getAtmAvailableBalance()) {
      throw new Error("Not sufficient amount in the atm");
    }

    this.currentAccount.withdraw(amount);
    const cash = this.atm.dispenseCash(amount);
    console.log(`Please collect your cash:`, JSON.stringify(cash));
  }

  depost(amount) {
    if (!this.currentAccount) {
      throw new Error("Not authenticated");
    }
    this.currentAccount.creditAmount(amount);
    console.log("Amoubt credited successfully");
  }

  checkBalance() {
    if (!this.currentAccount) {
      throw new Error("Not authenticated");
    }

    const balance = this.currentAccount.getBalance();
    console.log(`Your balance ${balance}`)
  }

  viewTransactionHistory() {
    if (!this.currentAccount) {
      throw new Error("Not authenticated");
    }

    const history =  JSON.stringify(this.currentAccount.getTransactionHistory())
    console.log(`history for account ${this.currentAccount.accountNumber}`, history)
    
  }
}
