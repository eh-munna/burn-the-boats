const car = {
  make: 'Honda',
  model: 'Civic',
  year: 2019,
};

const vehicle = <T, K extends keyof T>(type: T, property: K) => {
  return type[property];
};

console.log(vehicle(car, 'make')); // Output: Honda
console.log(vehicle(car, 'model')); // Output: Civic
console.log(vehicle(car, 'year')); // Output: 2019

// console.log(vehicle(car, 'color')); // Output: undefined

const UserRoles = {
  Admin: 'Admin',
  User: 'User',
  Guest: 'Guest',
} as const;

type UserRoleKeys = typeof UserRoles;
/* type UserRoleKeys = {
    Admin: string;
    User: string;
    Guest: string;
} */

type TUserRoles = keyof typeof UserRoles;

const checkRoles = (role: TUserRoles) => {
  if (role === 'Admin') {
    console.log('User is an Admin');
  } else if (role === 'User') {
    console.log('User is a User');
  } else if (role === 'Guest') {
    console.log('User is a Guest');
  } else {
    console.log('Invalid role');
  }
};
