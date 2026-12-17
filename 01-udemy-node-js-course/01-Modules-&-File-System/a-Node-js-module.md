# Level 1 — Understanding modules

## What problems might you encounter if your application grows to 50 or 100 functions?
- Difficulty in maintainance of code.
- Difficulty in understanding the code.
- Difficulty for two developers, working on the same file.
- Difficulty in changin the code, because one part of the code might be depend other part.
- Difficulty use this file in another part of the code.


## How would you divide this code into separate files?
```js
// index.js

// User management
function createUser() {}
function deleteUser() {}

// Expense management
function addExpense() {}
function deleteExpense() {}

// Calculations
function calculateTotal() {}
function calculateMonthlyTotal() {}
```
- Create 3 sub folders 'user-management', 'expense-management', and calculations.
- In 'user-management' folder I'll create 'createUser' and 'deleteUser' file with these  `createUser()` and `deleteUser()` functions resp. in it.
- In 'expense-management' folder I'll create 'addExpense' and 'deleteExpense' file with these `addExpense()` and `deleteExpense()` functions in it.
- In 'calculations' folder I'll create 'calculateTotal' and 'calculateMonthlyTotal' file with these `calculateTotal()` and `calculateMonthlyTotal()` functions in it.

Note: This structure is only useful when I've less files, when no of files are increase then I'll move all related tasks in same file, like calculate related tasks in calculations.js file.


## Draw a small folder structure for your proposed solution.
```text
project-root/
├── user-management/
│   ├── createUser.js            # createUser()
│   └── deleteUser.js            # deleteUser()
├── expense-management/
│   ├── addExpense.js            # addExpense()
│   └── deleteExpense.js         # deleteExpense()
├── calculations/
│   ├── calculateTotal.js        # calculateTotal()
│   └── calculateMonthlyTotal.js # calculateMonthlyTotal()
└── index.js                     # Main entry file
```



## Explain how index.js would use functions from another file.
I'll export each function from another file and then import it to index.js file.