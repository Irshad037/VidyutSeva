
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Phone, Lock, Eye, EyeOff } from "lucide-react";
import AuthLayout from "./components/AuthLayout";
import { useSignup } from "../../hooks/auth/useSignup";

const Signup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const signupMutation = useSignup();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      return;
    }

    const { confirmPassword, ...signupData } = formData;

    signupMutation.mutate(signupData, {
      onSuccess: () => {
        navigate("/login");
      },
    });
  };

  const fields = [
    { name: "name", label: "Full Name", icon: User, type: "text", placeholder: "Enter your full name" },
    { name: "email", label: "Email Address", icon: Mail, type: "email", placeholder: "Enter your email" },
    { name: "phone", label: "Mobile Number", icon: Phone, type: "tel", placeholder: "Enter your mobile number" },
  ];

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join VidyutSeva and access smarter electricity services."
    >
      <form onSubmit={handleSubmit} className="space-y-4">

        {fields.map(({ name, label, icon: Icon, type, placeholder }) => (
          <div key={name}>
            <label className="block text-sm font-semibold mb-2">
              {label}
            </label>

            <div className="relative">
              <Icon className="absolute left-4 top-3.5 text-gray-400" size={19} />

              <input
                type={type}
                name={name}
                required
                value={formData[name]}
                onChange={handleChange}
                placeholder={placeholder}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#61197B] focus:ring-2 focus:ring-purple-100"
              />
            </div>
          </div>
        ))}

        {["password", "confirmPassword"].map((name) => (
          <div key={name}>
            <label className="block text-sm font-semibold mb-2">
              {name === "password" ? "Password" : "Confirm Password"}
            </label>

            <div className="relative">
              <Lock className="absolute left-4 top-3.5 text-gray-400" size={19} />

              <input
                type={showPassword ? "text" : "password"}
                name={name}
                required
                minLength={8}
                value={formData[name]}
                onChange={handleChange}
                placeholder={`Enter ${name === "password" ? "password" : "confirm password"}`}
                className="w-full pl-12 pr-12 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#61197B] focus:ring-2 focus:ring-purple-100"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3.5 text-gray-400"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>
        ))}

        <label className="flex items-start gap-2 text-sm text-gray-600">
          <input type="checkbox" required className="mt-1 accent-[#61197B]" />
          <span>
            I agree to the Terms of Service and Privacy Policy.
          </span>
        </label>

        <button
          type="submit"
          disabled={signupMutation.isPending}
          className="cursor-pointer w-full bg-[#61197B] hover:bg-[#4d1263] disabled:opacity-60 text-white py-3 rounded-xl font-semibold transition"
        >
          {signupMutation.isPending ? "Creating Account..." : "Create Account"}
        </button>
        {signupMutation.isError && (
          <p className="text-red-500 text-sm text-center">
            {signupMutation.error?.response?.data?.error ||
              "Something went wrong. Please try again."}
          </p>
        )}

        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-[#61197B] font-bold">
            Login
          </Link>
        </p>

      </form>
    </AuthLayout>
  );
};

export default Signup;
