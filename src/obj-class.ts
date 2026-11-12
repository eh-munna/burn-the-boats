/* interface Employee {
  id: number;
  name: string;
  baseSalary: number;
}

const employee1: Employee = {
  id: 1,
  name: 'John Doe',
  baseSalary: 1000,
};
const employee2: Employee = {
  id: 2,
  name: 'Jane Smith',
  baseSalary: 1200,
}; */

class Employee {
  id: number;
  name: string;
  baseSalary: number;

  constructor(id: number, name: string, baseSalary: number) {
    this.id = id;
    this.name = name;
    this.baseSalary = baseSalary;
  }
}

const employee1 = new Employee(1, 'John Doe', 1000);
const employee2 = new Employee(2, 'Jane Smith', 1200);
