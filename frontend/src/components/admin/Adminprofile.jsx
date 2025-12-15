import React, { useEffect, useState } from "react"
import { FiLogOut } from "react-icons/fi"
import { useGetAdminDataQuery, useLogoutAdminMutation, useUpdateProfileMutation, } from "../../redux/apis/adminApi"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import { useFormik } from "formik"
import * as yup from "yup"

const Adminprofile = () => {
    const navigate = useNavigate()
    const { data, isLoading, isError, refetch } = useGetAdminDataQuery()
    const [updateAdmin, { isLoading: updateLoading }] = useUpdateProfileMutation()
    const [logout, { isSuccess, isLoading: logoutLoading }] = useLogoutAdminMutation()

    const [editItem, setEditItem] = useState(null)

    const handleClass = (field) =>
        formik.touched[field] && formik.errors[field]
            ? "border-red-500 rounded-lg px-3 py-2 w-full"
            : "border-gray-300 rounded-lg px-3 py-2 w-full"

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            name: editItem?.name || "",
            image: null,
            email: editItem?.email || "",
            mobile: editItem?.mobile || "",
        },
        validationSchema: yup.object({
            name: yup.string().required("Enter name"),
            image: yup.mixed().notRequired(),
            email: yup.string().required("Enter email"),
            mobile: yup.string().required("Enter mobile"),
        }),
        onSubmit: async (values, { resetForm }) => {
            if (!editItem?._id) return toast.error("Admin ID not found")

            const fd = new FormData()
            fd.append("name", values.name || editItem.name)
            fd.append("email", values.email || editItem.email)
            fd.append("mobile", values.mobile || editItem.mobile)
            if (values.image) fd.append("image", values.image)

            try {

                await updateAdmin({ id: editItem._id, formData: fd }).unwrap()
                toast.success("Admin updated successfully ✅")
                document.getElementById("my_modal_5").close()
                resetForm()
                refetch()
            } catch (error) {
                toast.error(error?.data?.message || "Update failed ❌")
            }
        },

    });

    useEffect(() => {
        if (isSuccess) {
            toast.success("Admin logged out successfully ✅")
            navigate("/login");
        }
    }, [isSuccess, navigate]);

    if (isLoading) return <p className="text-center mt-10">Loading...</p>
    if (isError)
        return (
            <p className="text-center mt-10 text-red-500">
                Error fetching admin data!
            </p>
        );

    return <>
        <div className='bg-white ps-7 text-2xl font-serif'>
            <h1>Admin-Profile</h1>
        </div>
        <div className="min-h-screen flex justify-center items-center bg-white px-4">


            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 overflow-hidden">
                {/* Left side - Profile Pic */}
                <div className="bg-blue-100 flex flex-col justify-center items-center p-8">
                    <img
                        src={data?.image}
                        alt=""
                        className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-md mb-6"
                    />
                    <h2 className="text-2xl font-bold text-gray-800">{data?.name || "Admin Name"}</h2>
                    <p className="text-gray-500 text-sm mt-1">Administrator</p>
                </div>

                {/* Right side - Info & Actions */}
                <div className="p-10 flex flex-col justify-center">
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">Profile</h2>
                    <p className="text-gray-500 mb-6 text-sm">
                        Manage your account information and logout securely.
                    </p>

                    <div className="space-y-4 mb-6">
                        <div>
                            <p className="text-xs text-gray-400 uppercase">Email</p>
                            <p className="text-gray-700 font-medium">{data?.email || "admin@example.com"}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-400 uppercase">Mobile</p>
                            <p className="text-gray-700 font-medium">{data?.mobile || "+91 9876543210"}</p>
                        </div>
                    </div>

                    {/* Open Modal Button */}
                    <button
                        onClick={() => {
                            setEditItem(data);
                            document.getElementById("my_modal_5").showModal();
                        }}
                        className="w-full sm:w-auto bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-semibold py-2 px-6 rounded-xl shadow-lg transform hover:scale-105 transition mb-4"
                    >
                        Update Profile
                    </button>


                    <button
                        onClick={logout}
                        disabled={logoutLoading}
                        className="bg-blue-500 hover:bg-blue-600 transition duration-200 text-white flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold shadow-md"
                    >
                        <FiLogOut size={18} /> {logoutLoading ? "Logging out..." : "Logout"}
                    </button>
                </div>
            </div>

            {/* Modal */}
            <dialog id="my_modal_5" className="modal modal-bottom sm:modal-middle">
                <div className="modal-box bg-white shadow-2xl rounded-2xl p-6 w-full max-w-lg">
                    <h3 className="font-bold text-2xl text-gray-800 mb-6 text-center">
                        Edit Admin Profile
                    </h3>
                    <form onSubmit={formik.handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter Name"
                                    className={handleClass("name") + " focus:ring-2 focus:ring-blue-400 focus:outline-none"}
                                    {...formik.getFieldProps("name")}
                                />
                                {formik.touched.name && formik.errors.name && (
                                    <p className="text-red-500 text-xs mt-1">{formik.errors.name}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                                <input
                                    type="text"
                                    name="email"
                                    placeholder="Enter Email"
                                    className={handleClass("email") + " focus:ring-2 focus:ring-blue-400 focus:outline-none"}
                                    {...formik.getFieldProps("email")}
                                />
                                {formik.touched.email && formik.errors.email && (
                                    <p className="text-red-500 text-xs mt-1">{formik.errors.email}</p>
                                )}
                            </div>
                        </div>


                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Mobile</label>
                            <input
                                type="text"
                                name="mobile"
                                placeholder="Enter Mobile Number"
                                className={handleClass("mobile") + " focus:ring-2 focus:ring-blue-400 focus:outline-none"}
                                {...formik.getFieldProps("mobile")}
                            />
                            {formik.touched.mobile && formik.errors.mobile && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.mobile}</p>
                            )}
                        </div>


                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Image</label>
                            <input
                                type="file"
                                name="image"
                                className={handleClass("image")}
                                onChange={(e) => formik.setFieldValue("image", e.currentTarget.files[0])}
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
                            <button
                                type="submit"
                                className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg shadow-md transition duration-200 font-semibold"
                            >
                                Update
                            </button>
                            <form method="dialog">
                                <button
                                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-5 py-2 rounded-lg shadow-md transition duration-200 font-semibold"
                                >
                                    Close
                                </button>
                            </form>
                        </div>
                    </form>
                </div>
            </dialog>
        </div>
    </>
};

export default Adminprofile
