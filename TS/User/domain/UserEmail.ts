export class UserEmail {
  value: string;

  constructor(value: string) {
    this.value = value;
    this.ensureIsValid();
  }

  private ensureIsValid() {
    if (this.value.length < 3) {
      throw new Error("User email must be at least 3 characters long");
    }

    if (!this.value.includes("@")) {
      throw new Error("User email must be a valid email address");
    }
  }
}
