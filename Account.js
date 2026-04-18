//each user account
export class Acccount {
  constructor(accountNumber, pin, balance = 0) {
    this.accountNumber = accountNumber;
    this.pin = pin;
    this.balance = balance;
    this.transactionsHistory = [];
  }

  verifyPin(pin) {
    return this.pin === pin;
  }

  addTransaction(type, amount) {
    this.transactionsHistory.push({
      type,
      amount,
      date: new Date().toLocaleDateString(),
    });
  }

  withdraw(amount) {
    if (amount > this.balance) {
      return new Error("not sufficient amount in your balance");
    }

    this.balance -= amount;
    this.addTransaction("amount debited", amount);
  }

  creditAmount(amount) {
    this.balance += amount;
    this.addTransaction("amount credited", amount);
  }

  getBalance() {
    return this.balance;
  }

  getTransactionHistory() {
    return this.transactionsHistory;
  }
}
