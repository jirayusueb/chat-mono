export type UserId = string;

export type UserData = {
  id: UserId;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
};

export class User {
  readonly id: UserId;
  readonly email: string;
  readonly name: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  constructor(data: UserData) {
    this.id = data.id;
    this.email = data.email;
    this.name = data.name;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
  }

  updateName(name: string): User {
    return new User({
      ...this.toData(),
      name,
      updatedAt: new Date(),
    });
  }

  updateEmail(email: string): User {
    return new User({
      ...this.toData(),
      email,
      updatedAt: new Date(),
    });
  }

  isValid(): boolean {
    return this.email.length > 0 && this.name.length > 0;
  }

  toData(): UserData {
    return {
      id: this.id,
      email: this.email,
      name: this.name,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
