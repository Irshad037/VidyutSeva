
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import AuthLayout from "./components/AuthLayout";
import { useLogin } from "../../hooks/auth/useLogin";

const Login = () => {
  const navigate = useNavigate();
  const loginMutation = useLogin();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });



  const handleSubmit = (e) => {
    e.preventDefault();

    loginMutation.mutate(formData, {
      onSuccess: (data) => {
        const user = data.user;
        const role = user.role;
        console.log(user.mustChangePassword);
        

        if (user.mustChangePassword) {
          navigate("/settings", { replace: true });
          return;
        }

        if (role === "admin") {
          navigate("/admin/dashboard");
        } else if (role === "citizen") {
          navigate("/citizen/complaint");
        } else if (role === "technician") {
          navigate("/technician/dashboard");
        }
      },
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  return (
    <AuthLayout
      title="Welcome Back!"
      subtitle="Login to access your VidyutSeva account."
    >
      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Email */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-[#201911]">
            Email Address
          </label>

          <div className="relative">
            <Mail
              className="absolute left-4 top-3.5 text-gray-400"
              size={19}
            />

            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#61197B] focus:ring-2 focus:ring-purple-100 transition"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-[#201911]">
            Password
          </label>

          <div className="relative">
            <Lock
              className="absolute left-4 top-3.5 text-gray-400"
              size={19}
            />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full pl-12 pr-12 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#61197B] focus:ring-2 focus:ring-purple-100 transition"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-3.5 text-gray-400 hover:text-[#61197B] transition"
            >
              {showPassword ? (
                <EyeOff size={19} />
              ) : (
                <Eye size={19} />
              )}
            </button>
          </div>
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex justify-between items-center text-sm">

          <label className="flex gap-2 items-center text-gray-600 cursor-pointer">
            <input
              type="checkbox"
              className="accent-[#61197B] w-4 h-4"
            />
            Remember me
          </label>

          <Link
            to="/forgot-password"
            className="text-[#61197B] font-semibold hover:underline"
          >
            Forgot Password?
          </Link>

        </div>

        {/* Login Button */}
        <button
          type="submit"
          disabled={loginMutation.isPending}
          className="cursor-pointer w-full bg-[#61197B] hover:bg-[#4d1263] text-white py-3 rounded-xl font-semibold transition shadow-md hover:shadow-lg"
        >
          {loginMutation.isPending ? "Logging in..." : "Login to Account"}
        </button>
        {loginMutation.isError && (
          <p className="text-red-500 text-sm text-center">
            {loginMutation.error?.response?.data?.error ||
              "Something went wrong. Please try again."}
          </p>
        )}


        {/* Signup Link */}
        <p className="text-center text-sm text-gray-600 pt-2">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-[#61197B] font-bold hover:underline"
          >
            Sign Up
          </Link>
        </p>

      </form>
    </AuthLayout>
  );
};

export default Login;
