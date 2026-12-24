"use client";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm } from "react-hook-form";

import { IsEmail, IsString, Length } from "class-validator";

export class RegisterDto {
  @IsEmail()
  email: string = "";

  @IsString()
  @Length(3, 20, { message: "Username must be between 3 and 20 characters" })
  username: string = "";

  @IsString()
  @Length(6, 100, { message: "Password must be between 6 and 100 characters" })
  password: string = "";
}
export default function Page() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterDto>({
    defaultValues: {
      email: "",
    },
    resolver: classValidatorResolver(RegisterDto),
  });
  const onSubmit = (data: RegisterDto) => {
    alert(`Submitted email: ${data.email}`);
  };
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
        <input
          type="email"
          {...register("email", { required: "Email is required" })}
          placeholder="Enter your email"
          className="border p-2"
        />
        {errors.email && (
          <span className="text-red-500">{errors.email.message}</span>
        )}
        <input
          type="text"
          {...register("username", { required: "Username is required" })}
          placeholder="Enter your username"
          className="border p-2"
        />
        {errors.username && (
          <span className="text-red-500">{errors.username.message}</span>
        )}
        <input
          type="password"
          {...register("password", { required: "Password is required" })}
          placeholder="Enter your password"
          className="border p-2"
        />
        {errors.password && (
          <span className="text-red-500">{errors.password.message}</span>
        )}
        <button type="submit" className="border p-2">
          Submit
        </button>
      </form>
    </div>
  );
}
