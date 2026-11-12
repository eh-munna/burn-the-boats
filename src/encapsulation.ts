class Employee {
  constructor(
    public id: number,
    public name: string,
    private _baseSalary: number,
  ) {}

  get baseSalary(): number {
    return this._baseSalary;
  }

  set baseSalary(value: number) {
    if (value < 0) {
      throw new Error('Salary cannot be negative');
    }
    this._baseSalary = value;
  }
}

const employee1 = new Employee(1, 'John Doe', 1000);
const employee2 = new Employee(2, 'Jane Smith', 1200);

console.log(employee1.baseSalary);
employee1.baseSalary = 1500;
console.log(employee1.baseSalary);
