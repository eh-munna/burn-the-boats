class Employee {
  constructor(
    public id: number,
    public name: string,
    protected _baseSalary: number,
  ) {}

  payable(): number {
    return this._baseSalary;
  }
}

class Manager extends Employee {
  constructor(
    id: number,
    name: string,
    _baseSalary: number,
    public department: string,
  ) {
    super(id, name, _baseSalary);
  }

  set baseSalary(salary: number) {
    if (salary < 0) {
      throw new Error('Base salary cannot be negative.');
    }
    this._baseSalary = this._baseSalary + salary;
  }

  describe(): string {
    return `Manager ${this.name} works in the ${this.department} department and earns a base salary of ${this._baseSalary}.`;
  }
}
const manager = new Manager(2, 'Jane Smith', 1200, 'Engineering');
manager.baseSalary = 1300; // Update base salary using the setter

console.log(manager.describe());
