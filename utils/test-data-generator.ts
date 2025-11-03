import { faker } from '@faker-js/faker';

export class TestDataGenerator {
  static generateEmployeeData() {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      employeeId: faker.string.numeric(5),
      username: faker.internet.username(), 
      password: faker.internet.password(),
    };
  }

  static getFutureDate(daysFromNow: number = 7): string {
    const date = new Date();
    date.setDate(date.getDate() + daysFromNow);
    return date.toISOString().split('T')[0]; 
  }

  static generateLeaveData() {
    const fromDate = this.getFutureDate(7);
    const toDate = this.getFutureDate(7);
    
    return {
      fromDate,
      toDate,
      leaveType: 'Vacation'
    };
  }

  static generateJobDetails() {
    const jobTitles = [
      'Software Engineer',
      'QA Engineer', 
      'Product Manager',
      'HR Manager',
      'Sales Manager',
      'Technical Lead'
    ];
    
    return {
      jobTitle: faker.helpers.arrayElement(jobTitles),
      department: faker.helpers.arrayElement(['Engineering', 'HR', 'Sales', 'Finance']),
      employmentStatus: faker.helpers.arrayElement(['Full-Time', 'Part-Time', 'Contract'])
    };
  }
}