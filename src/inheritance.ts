class Employee {
  constructor(
    public id: number,
    public name: string,
    protected _baseSalary: number,
  ) {}

  get baseSalary(): number {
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

  describe(): string {
    return `Manager ${this.name} works in the ${this.department} department and earns a base salary of ${this._baseSalary}.`;
  }
}
const manager = new Manager(2, 'Jane Smith', 1200, 'Engineering');

console.log(manager.describe());
