<p align="center">
  <img src="https://raw.githubusercontent.com/Ultimate-Chicken/Leasr/main/docs/leasr_title.png" alt="Leasr logo" width="220">
</p>
 
<p align="center"><b>Rent smart. Live free.</b><br>

A command-line leasing system written in Java. Customers can buy, lease or rent-to-own household products, and administrators can manage the product catalogue and view all contracts.

Built as a university group project part of MS221 - Advanced Application Development II to practise object-oriented design in business context.

## Features

- **Customer view:** browse products, create an account, log in, sign a contract, terminate a contract
- **Admin view:** add, view, change and delete products, view stock levels and all contracts
- **Three contract types:**
  - **Purchase:** pay the full price once
  - **Lease:** pay a deposit plus a lower monthly payment
  - **Rent-to-own:** monthly payments with interest, then the product is yours

## OOP concepts used

- **Abstract classes and inheritance:** `Contract` → `RecurringContract` → `Lease` / `RentToOwn`, and `Contract` → `Purchase`
- **Polymorphism:** each contract type implements its own `calculateTotalCost()`
- **Encapsulation:** private fields with getters and setters
- **Model-view-controller:** `Controller` handles the logic and `viewClass` handles all input and output

```mermaid
classDiagram
    Contract <|-- Purchase
    Contract <|-- RecurringContract
    RecurringContract <|-- Lease
    RecurringContract <|-- RentToOwn
    Contract o-- Product
    Controller --> Contract
    Controller --> Product
    Controller --> Account
    Controller --> viewClass
    class Contract {
        <<abstract>>
        +calculateTotalCost()*
    }
    class RecurringContract {
        <<abstract>>
    }
```

## How to run

You need Java 11 or newer.

```bash
javac -encoding UTF-8 -d out src/*.java
java -cp out Main
```

Then choose **1** for the customer view or **2** for the admin view. Ten sample products (IDs `1001`–`1010`) are loaded at start.

## Tests

`test/ControllerTest.java` contains JUnit 5 tests for contract cost calculations and for linking contracts to accounts. Run them from an IDE such as BlueJ.

## Authors

Noah & Max
