import React, { useEffect } from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import { toast } from "react-toastify";
import { useRegisterAdminMutation } from "../../redux/apis/adminApi";
import { useNavigate, Link } from "react-router-dom";
import clsx from "clsx";
import photo from "../../assets/image.jpg";

const Register = () => {
    const navigate = useNavigate()
    const [register, { isError, isSuccess }] = useRegisterAdminMutation()

    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            mobile: "",
            password: "",
            image: "",
        },
        validationSchema: yup.object({
            name: yup.string().required("Enter Name"),
            email: yup.string().email("Invalid email").required("Enter email"),
            mobile: yup
                .string()
                .length(10, "Must be 10 digits")
                .required("Enter mobile"),
            password: yup.string().required("Enter password"),
            image: yup.mixed().required("Upload image"),
        }),
        onSubmit: (values, { resetForm }) => {
            const fd = new FormData()
            fd.append("name", values.name)
            fd.append("email", values.email)
            fd.append("mobile", values.mobile)
            fd.append("password", values.password)
            fd.append("image", values.image)

            register(fd)
            resetForm()
        },
    });

    const handleClass = (field) =>
        clsx("input input-bordered w-full px-4 py-3 border rounded-lg", {
            "input-error": formik.touched[field] && formik.errors[field],
            "input-success": formik.touched[field] && !formik.errors[field],
        });

    useEffect(() => {
        if (isError) toast.error("Register failed ❌")
    }, [isError]);

    useEffect(() => {
        if (isSuccess) {
            toast.success("Register successfully ✅")
            navigate("/login");
        }
    }, [isSuccess]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-100 to-white">

            <div className="relative bg-white rounded-2xl shadow-lg w-[800px] flex p-10 overflow-hidden">


                <div className="absolute -left-0 top-1/2 -translate-y-1/2">
                    <img src={photo} alt="Illustration" className="w-60" />
                </div>

                <div className="ml-auto w-2/3 flex flex-col justify-center">
                    <h2 className="text-4xl font-extrabold text-gray-800 mb-2 tracking-tight font-sans">
                        Register
                    </h2>
                    <p className="text-gray-500 mb-8 text-base font-light leading-relaxed">
                        Welcome! Create your account and join us 🚀
                    </p>

                    <form onSubmit={formik.handleSubmit} className="space-y-4">
                        <input
                            {...formik.getFieldProps("name")}
                            type="text"
                            placeholder="Name"
                            className={handleClass("name")}
                        />
                        {formik.touched.name && formik.errors.name && (
                            <p className="text-red-500 text-xs">{formik.errors.name}</p>
                        )}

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
                            {...formik.getFieldProps("mobile")}
                            type="text"
                            placeholder="Mobile"
                            maxLength={10}
                            className={handleClass("mobile")}
                        />
                        {formik.touched.mobile && formik.errors.mobile && (
                            <p className="text-red-500 text-xs">{formik.errors.mobile}</p>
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

                        <input
                            type="file"
                            className={handleClass("image")}
                            onChange={(e) =>
                                formik.setFieldValue("image", e.currentTarget.files[0])
                            }
                        />
                        {formik.touched.image && formik.errors.image && (
                            <p className="text-red-500 text-xs">{formik.errors.image}</p>
                        )}

                        <button
                            type="submit"
                            className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                        >
                            Sign up
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-gray-600">
                        Already have an account?{" "}
                        <Link to="/login" className="text-green-600 font-medium hover:underline">
                            Log in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
