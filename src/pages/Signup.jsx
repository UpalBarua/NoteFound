import toast from "react-hot-toast";
import { signup } from "../../firebase.config";

export default function Signup() {
  return (
    <div className="flex items-center justify-center h-120">
      <form
        onSubmit={async function (event) {
          event.preventDefault();
          const email = event.target.elements.email.value;
          const password = event.target.elements.password.value;
          const response = await signup(email, password);
          toast.success("Successfully toasted!");
          console.log(response);
        }}
      >
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <legend className="fieldset-legend text-xl font-bold">
            Create a New Account
          </legend>

          <label className="label">Email</label>
          <input
            type="email"
            className="input"
            placeholder="Email"
            name="email"
          />

          <label className="label">Password</label>
          <input
            type="password"
            className="input"
            placeholder="Password"
            name="password"
          />

          <button className="btn btn-neutral mt-4">Sign Up</button>
        </fieldset>
      </form>
    </div>
  );
}
