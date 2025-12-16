// Data structure for the quiz: 25 questions focused on Chapter 8: Design ATM
const chapter_08_quiz_data = [
    // --- CHAPTER 8: DESIGN ATM (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Core Design Pattern (Operational Flow)
    {
        q: "Which design pattern is fundamental for modeling the operational flow of the ATM (e.g., Card Inserted -> PIN Entered -> Transaction Selected) and defining behavior specific to each mode?",
        options: ["Factory Pattern", "State Pattern", "Observer Pattern", "Strategy Pattern"],
        answerIndex: 1,
        chapter: "8: Design ATM",
        difficulty: "Easy"
    },

    // Q2: Class Responsibility (SRP)
    {
        q: "To adhere to SRP, which class should be solely responsible for interfacing with the bank's remote server to execute transactions and verify account details?",
        options: ["Transaction", "CardReader", "BankConnectorService", "Dispenser"],
        answerIndex: 2,
        chapter: "8: Design ATM",
        difficulty: "Medium"
    },

    // Q3: Design Pattern for Transaction Types
    {
        q: "To easily add new transaction types (e.g., bill payment, mobile top-up) without altering the main `TransactionProcessor`, the specific logic for each type should be implemented using the:",
        options: ["State Pattern", "Strategy Pattern", "Builder Pattern", "Decorator Pattern"],
        answerIndex: 1,
        chapter: "8: Design ATM",
        difficulty: "Medium"
    },

    // Q4: Decoupling Hardware (DIP)
    {
        q: "The `ATMController` should interact with the physical cash dispenser via an abstraction like `ICashDispenser` rather than a concrete `HardwareDispenser` class. This follows:",
        options: ["Liskov Substitution Principle (LSP)", "Dependency Inversion Principle (DIP)", "Single Responsibility Principle (SRP)", "Interface Segregation Principle (ISP)"],
        answerIndex: 1,
        chapter: "8: Design ATM",
        difficulty: "Medium"
    },

    // Q5: Authorization Flow
    {
        q: "Which pattern is ideal for handling the sequential steps of authentication, such as: 1. Validate Card; 2. Validate PIN; 3. Check Account Status?",
        options: ["Chain of Responsibility Pattern", "Adapter Pattern", "Facade Pattern", "Command Pattern"],
        answerIndex: 0,
        chapter: "8: Design ATM",
        difficulty: "Medium"
    },

    // Q6: Modeling Transaction Atomicity
    {
        q: "The LLD must ensure that the account balance update on the bank server AND the cash dispense operation are completed together or neither occurs. This concept is enforced by:",
        options: ["Asynchronous processing.", "A manual review process.", "Database transaction commit/rollback (atomicity).", "Using a Singleton design pattern."],
        answerIndex: 2,
        chapter: "8: Design ATM",
        difficulty: "Hard"
    },

    // Q7: Design Pattern for Simplified Interface
    {
        q: "To provide a clean, simplified interface for the `UserInterface` component to start and manage complex operations like withdrawal (which involves authentication, balance check, dispense, and logging), the LLD should use the:",
        options: ["Mediator Pattern", "Facade Pattern", "Bridge Pattern", "Flyweight Pattern"],
        answerIndex: 1,
        chapter: "8: Design ATM",
        difficulty: "Easy"
    },

    // Q8: Extensibility (OCP - Hardware)
    {
        q: "If the ATM needs to be upgraded with a new, faster card reader, which principle allows the old `CardReaderAdapter` to be replaced with the new one without altering the `ATMController` class?",
        options: ["Open-Closed Principle (OCP)", "Law of Demeter", "Interface Segregation Principle (ISP)", "Principle of Least Astonishment"],
        answerIndex: 0,
        chapter: "8: Design ATM",
        difficulty: "Medium"
    },

    // Q9: Modeling Card Retention
    {
        q: "In case of three failed PIN attempts, the ATM must retain the card. This behavior should be modeled as a transition to the 'Card Retained' State, and the associated logic should reside in the:",
        options: ["PIN Entry State's validation method.", "BankConnectorService.", "LogManager.", "Dispenser."],
        answerIndex: 0,
        chapter: "8: Design ATM",
        difficulty: "Easy"
    },

    // Q10: Data Modeling (Account Balance)
    {
        q: "The `Account` object, retrieved from the bank, should contain the balance. During a withdrawal, why is it critical that this balance data be considered authoritative and potentially synchronized/locked during the transaction?",
        options: ["To prevent memory allocation issues.", "To avoid race conditions where two simultaneous transactions could overdraw the account.", "To reduce network latency.", "To improve the user interface refresh rate."],
        answerIndex: 1,
        chapter: "8: Design ATM",
        difficulty: "Hard"
    },

    // Q11: Interface Segregation Principle (ISP)
    {
        q: "To adhere to ISP, the hardware interface should be split. For example, a `CardReader` class should only implement `IReadCard` and not be forced to implement methods only relevant to cash handling, such as:",
        options: ["`ejectCard()`", "`dispenseCash(amount)`", "`readPIN(input)`", "`insertCard()`"],
        answerIndex: 1,
        chapter: "8: Design ATM",
        difficulty: "Hard"
    },

    // Q12: Exception Handling (Funds)
    {
        q: "If the `BankConnectorService` returns an 'Insufficient Funds' error, the appropriate action for the `ATMController` is to:",
        options: ["Immediately dispense the requested cash.", "Transition to an `ErrorState` and notify the user via the screen.", "Log a warning and ignore the error.", "Retain the user's card immediately."],
        answerIndex: 1,
        chapter: "8: Design ATM",
        difficulty: "Easy"
    },

    // Q13: Factory Method Use Case
    {
        q: "A `TransactionFactory` is useful in the ATM LLD to:",
        options: ["Ensure all transactions use the same PIN.", "Centralize the creation of specific `WithdrawalTransaction` or `DepositTransaction` objects based on user selection.", "Validate the ATM's cash levels.", "Manage the ATM's physical log files."],
        answerIndex: 1,
        chapter: "8: Design ATM",
        difficulty: "Medium"
    },

    // Q14: Design Pattern for Receipt Printing
    {
        q: "To allow the system to optionally print a receipt in different formats (full, brief, email) without altering the `TransactionProcessor`, the receipt generation could use the:",
        options: ["Template Method Pattern or Strategy Pattern.", "Memento Pattern.", "Observer Pattern.", "Singleton Pattern."],
        answerIndex: 0,
        chapter: "8: Design ATM",
        difficulty: "Medium"
    },

    // Q15: Modeling Cash Inventory
    {
        q: "The `CashInventoryService` should be responsible for tracking the count of each denomination (e.g., $20 bills, $50 bills). This service should ideally be a:",
        options: ["Transient object created for each transaction.", "Singleton instance to ensure global consistency of cash levels across all operations.", "Simple local variable inside the `Dispense` state.", "Component managed by the bank server."],
        answerIndex: 1,
        chapter: "8: Design ATM",
        difficulty: "Medium"
    },

    // Q16: Data Structure for Dispensing
    {
        q: "When calculating the mix of banknotes to dispense (e.g., $100 as two $50s or five $20s), the `DispenseStrategy` typically uses the available denominations and counts, often modeled as a:",
        options: ["Queue of all bills.", "Priority Queue based on bill age.", "Map/Dictionary linking denomination value to current count.", "Stack of dispensed bills."],
        answerIndex: 2,
        chapter: "8: Design ATM",
        difficulty: "Medium"
    },

    // Q17: Observer Pattern Use Case
    {
        q: "The Observer Pattern is suitable for notifying the `AuditLogService` and the `AlarmService` whenever a critical event occurs, such as a large withdrawal or a suspected tampering attempt. This is an example of:",
        options: ["Tight coupling.", "Decoupling event producers from consumers.", "Enforcing SRP violation.", "Direct method invocation."],
        answerIndex: 1,
        chapter: "8: Design ATM",
        difficulty: "Medium"
    },

    // Q18: State Pattern Context (The ATM)
    {
        q: "In the State Pattern applied to the ATM, the `ATM` (the Context) object's primary responsibility is to:",
        options: ["Contain the entire transaction history.", "Hold a reference to the current `ATMState` object and delegate all state-specific requests to it.", "Hardcode all possible state transitions.", "Run the database cleanup script."],
        answerIndex: 1,
        chapter: "8: Design ATM",
        difficulty: "Easy"
    },

    // Q19: Liskov Substitution Principle (LSP)
    {
        q: "If `ICard` is implemented by `DebitCard` and `CreditCard`, LSP ensures that the `CardReader` component can interact with both card types via the `ICard` interface without knowing the specific type, provided that:",
        options: ["Both cards have the exact same magnetic strip data.", "The inherited behaviors (e.g., `getCardNumber()`) remain consistent with the interface contract.", "The ATM only accepts debit cards.", "The user enters the correct PIN."],
        answerIndex: 1,
        chapter: "8: Design ATM",
        difficulty: "Medium"
    },

    // Q20: Service Layer Justification
    {
        q: "Why is a dedicated `SecurityService` (separate from the `ATMState` classes) necessary in the LLD?",
        options: ["To manage the physical housing of the ATM.", "To centralize and enforce security policies like PIN encryption, card data hashing, and anti-skimming checks.", "To print security warnings on the receipt.", "To perform simple mathematical calculations."],
        answerIndex: 1,
        chapter: "8: Design ATM",
        difficulty: "Easy"
    },

    // Q21: Handling Communication Failure
    {
        q: "If the connection to the `BankConnectorService` fails *after* PIN validation but *before* the transaction is executed, the ATM should transition to the:",
        options: ["Cash Dispensing State.", "Card Retained State.", "Communication Failure State (out of service).", "Normal Idle State."],
        answerIndex: 2,
        chapter: "8: Design ATM",
        difficulty: "Medium"
    },

    // Q22: Decoupling UI (Command Pattern)
    {
        q: "User actions (like pressing the 'Withdraw' button) can be modeled as `Command` objects. The benefit of this in LLD is to decouple the UI buttons from the complex business logic of the transaction execution, allowing for:",
        options: ["Easier logging and undo/redo functionality.", "Faster cash counting.", "Reduced need for error handling.", "Simplified hardware setup."],
        answerIndex: 0,
        chapter: "8: Design ATM",
        difficulty: "Hard"
    },

    // Q23: Immutable Data
    {
        q: "Which piece of data, once created, should be immutable to maintain an accurate audit trail?",
        options: ["The current ATM cash inventory count.", "The user's selected transaction amount.", "The `Transaction` record after execution is complete.", "The user's new PIN."],
        answerIndex: 2,
        chapter: "8: Design ATM",
        difficulty: "Easy"
    },

    // Q24: Data Structure for Denominations
    {
        q: "To prevent the ATM from running out of a specific bill (e.g., $10s), the `CashInventoryService` needs a real-time count. The service should use which data structure to manage the different bill types?",
        options: ["A simple array of booleans.", "A Map where keys are denomination values (e.g., 20) and values are the integer counts.", "A set of all possible currency symbols.", "A linked list of transaction amounts."],
        answerIndex: 1,
        chapter: "8: Design ATM",
        difficulty: "Easy"
    },

    // Q25: Façade Pattern for System Start
    {
        q: "Upon boot-up, the ATM performs initialization (load config, run diagnostics, connect to bank). A `BootUpFacade` should wrap this complex sequence to provide a simple `startSystem()` method, adhering to the principle of:",
        options: ["High coupling.", "Law of Demeter (minimizing complexity and dependencies).", "LSP.", "SRP violation."],
        answerIndex: 1,
        chapter: "8: Design ATM",
        difficulty: "Medium"
    }
];

export { chapter_08_quiz_data };