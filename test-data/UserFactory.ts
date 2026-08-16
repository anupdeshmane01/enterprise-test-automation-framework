export interface UserCredentials {
  username: string;
  password: string;
}

export class UserFactory {
  static standardUser(): UserCredentials {
    return {
      username: 'standard_user',
      password: 'secret_sauce',
    };
  }

  static lockedOutUser(): UserCredentials {
    return {
      username: 'locked_out_user',
      password: 'secret_sauce',
    };
  }
}