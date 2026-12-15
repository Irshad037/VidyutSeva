
import { Zap, ShieldCheck, Activity } from "lucide-react";
import logo from '../../../assets/logo/logo6.png'


const AuthLayout = ({ children, title, subtitle }) => {
    return (
        <div className="min-h-screen grid lg:grid-cols-2 bg-[#FBF7ED]">

            {/* Left Section */}
            <div className="hidden lg:flex flex-col justify-between bg-[#61197B] p-12 text-white">

                <div className="flex items-center">
                    <div className="bg-[#FBF7ED] px-4 py-2 rounded-2xl inline-flex items-center">
                        <img
                            src={logo}
                            alt="VidyutSeva"
                            className="w-56 h-auto object-contain"
                        />
                    </div>
                </div>

                <div className="max-w-lg">
                    <div className="flex gap-4">
                        <div className="mb-8 bg-white/10 p-6 rounded-3xl w-fit">
                            <Activity size={65} className="text-[#F6B317]" />
                        </div>

                        <h2 className="text-5xl font-bold leading-tight">
                            Powering a
                            <span className="text-[#F6B317]"> Better </span>
                            Tomorrow.
                        </h2>
                    </div>


                    <p className="text-purple-100 mt-6 text-lg leading-8">
                        Report electricity issues, track complaints
                        and stay connected with your electricity
                        service provider.
                    </p>

                    <div className="mt-10 flex gap-6 text-sm text-purple-100">
                        <span className="flex items-center gap-2">
                            <ShieldCheck size={18} /> Secure Platform
                        </span>
                        <span className="flex items-center gap-2">
                            <Zap size={18} /> Smart Services
                        </span>
                    </div>
                </div>

                <p className="text-purple-200 text-sm">
                    © 2026 VidyutSeva. All rights reserved.
                </p>
            </div>

            {/* Right Section */}
            <div className="flex items-center justify-center p-5 sm:p-10">

                <div className="w-full max-w-md">

                    <div className="lg:hidden flex items-center gap-3 mb-10">
                        <div className="bg-[#61197B] p-3 rounded-xl">
                            <Zap className="text-[#F6B317]" />
                        </div>
                        <h1 className="text-2xl font-bold text-[#61197B]">
                            VidyutSeva
                        </h1>
                    </div>

                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-[#201911]">
                            {title}
                        </h2>
                        <p className="text-gray-500 mt-2">
                            {subtitle}
                        </p>
                    </div>

                    {children}

                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
