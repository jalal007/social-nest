import { useForm } from "react-hook-form";
import Field from "../common/Field";
import { useNavigate } from "react-router";
import { useAuth } from "../../hooks/useAuth";

export default function LoginForm() {
  const navigate = useNavigate();
  const { setAuth } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const submitForm = (formData) => {
    console.log(formData);
    const user = { ...formData };
    setAuth({ user });
    navigate("/");
  };

  return (
    <>
      <form
        className="border-b border-[#3F3F3F] pb-10 lg:pb-15"
        onSubmit={handleSubmit(submitForm)}
      >
        <Field label="Email" error={errors.email}>
          <input
            {...register("email", { required: "Email id is require" })}
            className={`auth-input ${errors.email ? "!border-red-500" : "border-grey-600"}`}
            name="email"
            type="email"
            id="email"
          />
        </Field>

        <Field label="Password" error={errors.password}>
          <input
            {...register("password", {
              required: "Password is require",
              minLength: {
                value: 8,
                message: "Password should be 8 characters",
              },
            })}
            className={`auth-input ${errors.email ? "!border-red-500" : "border-grey-400"}`}
            name="password"
            type="password"
            id="password"
          />
        </Field>

        <Field>
          <button
            className="auth-input bg-lwsGreen font-bold text-deepDark transition-all hover:opacity-90"
            type="submit"
          >
            Login
          </button>
        </Field>
      </form>
    </>
  );
}
