import { faker } from '@faker-js/faker';

export class TestDataGenerator {
  static generateEmployeeData() {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      employeeId: faker.string.numeric(5),
      username: faker.internet.username().toLowerCase().replace(/[^a-z0-9_]/g, '_').substring(0, 15),
      password: 'Temp123!',
      email: faker.internet.email().toLowerCase(),
      phone: faker.phone.number('###-###-####'),
      address: faker.location.streetAddress(),
      city: faker.location.city(),
      state: faker.location.state(),
      zipCode: faker.location.zipCode()
    };
  }

  static generateLeaveData() {
    const fromDate = new Date();
    fromDate.setDate(fromDate.getDate() + 7);
    const toDate = new Date(fromDate);
    toDate.setDate(toDate.getDate() + 2);

    return {
      fromDate: this.formatDate(fromDate),
      toDate: this.formatDate(toDate),
      leaveType: 'Vacation',
      comment: faker.lorem.sentence()
    };
  }

  static getFutureDate(daysFromNow: number): string {
    const date = new Date();
    date.setDate(date.getDate() + daysFromNow);
    return this.formatDate(date);
  }

  static getPastDate(daysAgo: number): string {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return this.formatDate(date);
  }

  private static formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  static generateJobDetails() {
    const jobTitles = [
      'Software Engineer',
      'QA Engineer',
      'Product Manager',
      'HR Manager',
      'Sales Manager',
      'Accountant',
      'IT Manager',
      'Network Administrator'
    ];

    const departments = [
      'Engineering',
      'Quality Assurance',
      'Product Development',
      'Human Resources',
      'Sales',
      'Finance',
      'IT',
      'Administration'
    ];

    return {
      jobTitle: faker.helpers.arrayElement(jobTitles),
      department: faker.helpers.arrayElement(departments),
      employmentStatus: faker.helpers.arrayElement(['Full-Time Permanent', 'Part-Time Permanent', 'Contract']),
      joinDate: this.getPastDate(faker.number.int({ min: 30, max: 365 }))
    };
  }
}