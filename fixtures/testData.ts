import { faker } from '@faker-js/faker';

export function genEmployee() {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const username = `${firstName.toLowerCase()}.${lastName.toLowerCase()}.${faker.number.int({min:100, max:999})}`;
  return { firstName, lastName, username };
}
