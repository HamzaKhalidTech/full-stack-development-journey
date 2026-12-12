
// ======================================
// 1. Parent Class
// ======================================

class Employee {
  constructor(name) {
    this.name = name;
  }

  calculateSalary() {
    console.log("Salary calculation is not defined.");
  }

  getDetails() {
    console.log(`Employee Name: ${this.name}`);
  }
}

// ======================================
// 2. Full-Time Employee
// ======================================

class FullTimeEmployee extends Employee {
  constructor(name, monthlySalary) {
    super(name);
    this.monthlySalary = monthlySalary;
  }

  calculateSalary() {
    return this.monthlySalary;
  }
}

// ======================================
// 3. Part-Time Employee
// ======================================

class PartTimeEmployee extends Employee {
  constructor(name, hoursWorked, hourlyRate) {
    super(name);

    this.hoursWorked = hoursWorked;
    this.hourlyRate = hourlyRate;
  }

  calculateSalary() {
    return this.hoursWorked * this.hourlyRate;
  }
}

// ======================================
// 4. Contract Employee
// ======================================

class ContractEmployee extends Employee {
  constructor(name, contractAmount) {
    super(name);
    this.contractAmount = contractAmount;
  }

  calculateSalary() {
    return this.contractAmount;
  }
}

// ======================================
// 5. Create Employees
// ======================================

const employees = [
  new FullTimeEmployee("Hamza", 100000),
  new PartTimeEmployee("Ali", 80, 1000),
  new ContractEmployee("Ahmed", 150000)
];

// ======================================
// 6. Process Salaries
// ======================================

function processSalaries(employeeList) {
  employeeList.forEach((employee) => {
    employee.getDetails();

    const salary = employee.calculateSalary();

    console.log(`Salary: ${salary}`);

    console.log("-------------------");
  });
}

// ======================================
// 7. Execute
// ======================================

processSalaries(employees);

// ======================================
// 8. instanceof Testing
// ======================================

console.log(
  employees[0] instanceof FullTimeEmployee
); // true

console.log(
  employees[0] instanceof Employee
); // true

console.log(
  employees[1] instanceof PartTimeEmployee
); // true
