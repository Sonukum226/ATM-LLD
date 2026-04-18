export class Atm {
  constructor() {
    this.accounts = {};
    this.denominations = {
      100: 10,
      500: 10,
      2000: 10,
    };
  }

  addAccount(acccount) {
    if (this.accounts[acccount.accountNumber]) {
      throw new Error(`${acccount.accountNumber} is already added`);
    }
    this.accounts[acccount.accountNumber] = acccount;
  }

  getAccount(accountNumber) {
    return this.accounts[accountNumber];
  }

  // this will give amount of money in ATM
  getAtmAvailableBalance() {
    return Object.keys(this.denominations).reduce(
      (totalValue, denomination) => {
        return totalValue + denomination * this.denominations[denomination];
      },
      0,
    );
  }

  dispenseCash(amount) {
    let remainingAmount = amount;
    const cashToDispense = {};

    for (const denomination of Object.keys(this.denominations).sort(
      (a, b) => b - a,
    )) {
      // how many currency note is required, also check minimum currency
      let currecnyCount = Math.min(
        Math.floor(remainingAmount / denomination),
        this.denominations[denomination],
      );
      if (currecnyCount > 0) {
        remainingAmount = remainingAmount - denomination * currecnyCount;
        this.denominations[denomination] = currecnyCount;
        cashToDispense[denomination] = currecnyCount;
      }
    }
    if (remainingAmount > 0) {
      throw new Error("Insufficient amount in ATM");
    }
    return cashToDispense;
  }
}
