import toast from "react-hot-toast";
import { signin } from "../../firebase.config";
import { Link } from "react-router";

export default function Signin() {
  async function onSubmit(event) {
    event.preventDefault();
    const email = event.target.elements.email.value;
    const password = event.target.elements.password.value;
    const response = await signin(email, password);

    if (response.success) {
      toast.success(response.message);
    } else {
      toast.error(response.message);
    }
  }

  return (
    <div className="flex items-center justify-center h-120">
      <form onSubmit={onSubmit}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <legend className="fieldset-legend text-xl font-bold">
            Sign In To Your Account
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

          <button className="btn btn-neutral mt-4">Sign In</button>
          <div className="text-sm text-center py-4">
            First time visiting?{" "}
            <Link to="/sign-up" className="text-blue-500 underline">
              Create an account
            </Link>
          </div>
        </fieldset>
      </form>
    </div>
  );
}
