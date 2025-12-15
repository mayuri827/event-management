import React, { useEffect } from "react"
import clsx from "clsx"
import { useFormik } from "formik"
import * as yup from "yup"
import { useNavigate, Link } from "react-router-dom"
import { toast } from "react-toastify"
import { useLoginCustomerMutation } from "../../redux/apis/customerApi"

const CustomerLoginPage = () => {
    const navigate = useNavigate()
    const [logincustomer, { data, isSuccess }] = useLoginCustomerMutation()

    const formik = useFormik({
        initialValues: {
            email: "",
            password: "",
        },
        validationSchema: yup.object({
            email: yup.string().required("Enter email"),
            password: yup.string().required("Enter password"),
        }),
        onSubmit: (values, { resetForm }) => {
            logincustomer(values)
            resetForm()
        },
    })

    // 👇 you wanted this to stay
    const handleClass = (arg) =>
        clsx(
            "w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition duration-200",
            {
                "border-red-500 focus:ring-red-400":
                    formik.touched[arg] && formik.errors[arg],
                "border-green-500 focus:ring-green-400":
                    formik.touched[arg] && !formik.errors[arg],
                "border-gray-300 focus:ring-orange-400":
                    !(formik.touched[arg] && formik.errors[arg]),
            }
        )

    useEffect(() => {
        if (isSuccess) {
            toast.success("Customer login successfully 🎉")
            navigate("/")
        }
    }, [isSuccess, navigate])

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
                    Login
                </h2>


                <form onSubmit={formik.handleSubmit} className="space-y-5">

                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            {...formik.getFieldProps("email")}
                            className={handleClass("email")}
                        />
                        {formik.touched.email && formik.errors.email && (
                            <p className="text-sm text-red-500 mt-1">
                                {formik.errors.email}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            {...formik.getFieldProps("password")}
                            className={handleClass("password")}
                        />
                        {formik.touched.password && formik.errors.password && (
                            <p className="text-sm text-red-500 mt-1">
                                {formik.errors.password}
                            </p>
                        )}
                    </div>
                    <button
                        type="submit"
                        className="w-full py-2 bg-orange-500 text-white rounded-lg shadow-md font-semibold text-lg hover:bg-orange-600 transition duration-200"
                    >
                        Login
                    </button>
                </form>

                {/* Footer */}
                <p className="text-sm text-center text-gray-600 mt-6">
                    Don’t have an account?{" "}
                    <Link
                        to="/customerregister"
                        className="text-orange-500 font-semibold hover:underline"
                    >
                        Register here
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default CustomerLoginPage
