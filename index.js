import { Acccount } from "./Account.js"
import { Atm } from "./Atm.js"
import { AtmController } from "./AtmController.js"


console.log('ATM machine')

const atm = new Atm()
const acccount1 = new Acccount("12342",3214, 4000)
const acccount2 = new Acccount("12345",3124, 6000)
atm.addAccount(acccount1)
atm.addAccount(acccount2);

const atmController = new AtmController(atm)


try {
  atmController.authenticate('12345', 3124);
  atmController.checkBalance();
  atmController.withdraw(2000);
  atmController.checkBalance();
  atmController.viewTransactionHistory();
  atmController.depost(3000);
  atmController.checkBalance();
  atmController.viewTransactionHistory();
} catch (error) {
  console.error(error.message);
}