import { useFormik } from 'formik'
import React, { useEffect } from 'react'
import clsx from 'clsx'
import * as yup from 'yup'
import { toast } from 'react-toastify'
import { Link, useNavigate } from 'react-router-dom'
import { useRegisterCustomerMutation } from '../../redux/apis/customerApi'

const CustomerRegisterPage = () => {
    const navigate = useNavigate()
    const [registercustomer, { isSuccess }] = useRegisterCustomerMutation()

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            name: "",
            email: "",
            mobile: "",
            password: "",
        },
        validationSchema: yup.object({
            name: yup.string().required("Enter Name"),
            email: yup.string().email("Invalid email").required("Enter email"),
            mobile: yup.string().required("Enter mobile"),
            password: yup.string().required("Enter password"),
        }),
        onSubmit: (values, { resetForm }) => {
            registercustomer(values)
            resetForm()
            console.log(values)
        }
    })

    const handleClasses = key =>
        clsx(
            "w-full px-4 py-2 border rounded-xl shadow-sm focus:outline-none focus:ring-2 transition-all duration-200",
            {
                "border-gray-300 focus:ring-blue-400": !(formik.touched[key] && formik.errors[key]),
                "border-red-500 focus:ring-red-400": formik.touched[key] && formik.errors[key],
                "border-green-500 focus:ring-green-400": formik.touched[key] && !formik.errors[key],
            }
        )

    useEffect(() => {
        if (isSuccess) {
            toast.success("Customer Register Successfully 🎉")
            navigate("/customerlogin")
        }
    }, [isSuccess])

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100">
            <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">
                <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
                    Create Account
                </h2>

                <form onSubmit={formik.handleSubmit} className="space-y-5">

                    {/* Name */}
                    <div>
                        <input
                            className={handleClasses('name')}
                            {...formik.getFieldProps('name')}
                            type="text"
                            placeholder="👤 Full Name"
                        />
                        {formik.errors.name && formik.touched.name && (
                            <p className="text-sm text-red-500 mt-1">{formik.errors.name}</p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <input
                            className={handleClasses('email')}
                            {...formik.getFieldProps('email')}
                            type="email"
                            placeholder="📧 Email Address"
                        />
                        {formik.errors.email && formik.touched.email && (
                            <p className="text-sm text-red-500 mt-1">{formik.errors.email}</p>
                        )}
                    </div>

                    {/* Mobile */}
                    <div>
                        <input
                            className={handleClasses('mobile')}
                            {...formik.getFieldProps('mobile')}
                            type="text"
                            placeholder="📱 Mobile No"
                        />
                        {formik.errors.mobile && formik.touched.mobile && (
                            <p className="text-sm text-red-500 mt-1">{formik.errors.mobile}</p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <input
                            className={handleClasses('password')}
                            {...formik.getFieldProps('password')}
                            type="password"
                            placeholder="🔑 Password"
                        />
                        {formik.errors.password && formik.touched.password && (
                            <p className="text-sm text-red-500 mt-1">{formik.errors.password}</p>
                        )}
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold py-2.5 rounded-xl shadow-md hover:from-blue-600 hover:to-purple-600 transition duration-200"
                    >
                        Register
                    </button>

                    {/* Login link */}
                    <p className="text-sm text-center text-gray-600 mt-4">
                        Already have an account?{" "}
                        <Link to="/customerlogin" className="text-blue-500 font-medium hover:underline">
                            Login
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    )
}

export default CustomerRegisterPage
