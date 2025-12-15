import React, { useEffect } from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import { toast, ToastContainer } from "react-toastify";
import { useLoginAdminMutation } from "../../redux/apis/adminApi";
import { Link, useNavigate } from "react-router-dom";
import photo from "../../assets/image.jpg";
import clsx from "clsx";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
    const navigate = useNavigate();
    const [loginAdmin, { data, isSuccess, isError, error, isLoading }] =
        useLoginAdminMutation();

    const formik = useFormik({
        initialValues: {
            email: "",
            password: "",
        },
        validationSchema: yup.object({
            email: yup.string().email("Invalid email").required("Enter email"),
            password: yup.string().required("Enter password"),
        }),
        onSubmit: (values, { resetForm }) => {
            loginAdmin(values); // mutation call only
            resetForm();
        },
    });

    // ✅ useEffect for success
    useEffect(() => {
        if (isSuccess) {
            toast.success("Admin Login Successfully ✅");
            navigate("/admin/bookinglist");
        }
    }, [isSuccess, navigate]);

    // ✅ useEffect for error
    useEffect(() => {
        if (isError) {
            const msg = error?.data?.message || "Something went wrong 🚫";
            toast.error(msg);
        }
    }, [isError, error]);

    const handleClass = (field) =>
        clsx(
            "input input-bordered w-full px-4 py-6 border rounded-lg transition",
            {
                "input-error": formik.touched[field] && formik.errors[field],
                "input-success": formik.touched[field] && !formik.errors[field],
            }
        );

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-100 to-white relative">
            <div className="relative bg-white rounded-2xl shadow-lg w-[800px] flex p-10 overflow-hidden">
                {/* Left Illustration */}
                <div className="absolute -left-0 top-1/2 -translate-y-1/2">
                    <img src={photo} alt="Illustration" className="w-48" />
                </div>

                {/* Right Side Form */}
                <div className="ml-auto w-2/3 flex flex-col justify-center">
                    <h2 className="text-4xl font-extrabold text-gray-800 mb-2 tracking-tight font-sans">
                        Log in
                    </h2>
                    <p className="text-gray-500 mb-8 text-base font-light leading-relaxed">
                        Let’s get in touch!
                    </p>

                    <form onSubmit={formik.handleSubmit} className="space-y-5">
                        <input
                            {...formik.getFieldProps("email")}
                            type="email"
                            placeholder="Email"
                            className={handleClass("email")}
                        />
                        {formik.touched.email && formik.errors.email && (
                            <p className="text-red-500 text-xs">{formik.errors.email}</p>
                        )}

                        <input
                            {...formik.getFieldProps("password")}
                            type="password"
                            placeholder="Password"
                            className={handleClass("password")}
                        />
                        {formik.touched.password && formik.errors.password && (
                            <p className="text-red-500 text-xs">{formik.errors.password}</p>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:opacity-50"
                        >
                            {isLoading ? "Logging in..." : "Let’s start!"}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-gray-600">
                        Don’t have an account?{" "}
                        <Link
                            to="/register"
                            className="text-green-600 font-medium hover:underline"
                        >
                            Sign up
                        </Link>
                    </p>
                </div>
            </div>

            {/* ToastContainer */}
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
        </div>
    );
};

export default Login;
