// The validation rules for each form, written with class-validator
import {
  IsEmail,
  IsIn,
  IsNotEmpty,
  Matches,
  MinLength,
  registerDecorator,
} from "class-validator";

// Our own rule: confirmPassword must be the same as password
function SameAsPassword(message: string) {
  return (target: object, propertyName: string) => {
    registerDecorator({
      target: target.constructor,
      propertyName,
      options: { message },
      validator: {
        validate: (value, args) =>
          value === (args?.object as { password: string }).password,
      },
    });
  };
}

export class LoginForm {
  @IsEmail({}, { message: "Please enter a valid email" })
  email!: string;

  @IsNotEmpty({ message: "Please enter your password" })
  password!: string;
}

export class RegisterForm {
  @MinLength(3, { message: "Name needs at least 3 letters" })
  fullName!: string;

  @IsEmail({}, { message: "Please enter a valid email" })
  email!: string;

  @Matches(/^9\d{9}$/, { message: "Enter a 10 digit number starting with 9" })
  phone!: string;

  @IsNotEmpty({ message: "Please enter your city" })
  city!: string;

  @IsIn(["female", "male", "other"], { message: "Please select your gender" })
  gender!: string;

  @Matches(/^(?=.*[A-Za-z])(?=.*\d).{8,}$/, {
    message: "Use 8 or more characters with a letter and a number",
  })
  password!: string;

  @IsNotEmpty({ message: "Please confirm your password" })
  @SameAsPassword("Passwords do not match")
  confirmPassword!: string;
}

export class ForgetPasswordForm {
  @IsEmail({}, { message: "Please enter a valid email" })
  email!: string;
}