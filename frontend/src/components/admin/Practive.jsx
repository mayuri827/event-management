import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiEdit, FiLogOut, FiX } from "react-icons/fi";
import { toast } from "react-toastify";
import { useGetAdminDataQuery, useLogoutAdminMutation, useUpdateProfileMutation } from "../../redux/apis/adminApi";
import { useFormik } from "formik";
import * as Yup from "yup";

const AdminProfile = () => {
    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [updateAdmin, { isLoading: updateLoading }] = useUpdateProfileMutation();

    const { data, isLoading, isError } = useGetAdminDataQuery();
    const [logout, { isSuccess, isLoading: logoutLoading }] = useLogoutAdminMutation();

    const formik = useFormik({
        initialValues: {
            name: data?.name || "",
            email: data?.email || "",
            mobile: data?.mobile || "",
            image: "",
        },
        enableReinitialize: true,
        validationSchema: Yup.object({
            name: Yup.string().required("Name is required"),
            email: Yup.string().email("Invalid email").required("Email is required"),
            mobile: Yup.string().required("Mobile is required"),
        }),
        onSubmit: async (values) => {
            try {
                if (!data?._id) throw new Error("Admin ID not found");

                const formData = new FormData();
                formData.append("name", values.name || data.name);
                formData.append("email", values.email || data.email);
                formData.append("mobile", values.mobile || data.mobile);
                if (values.image) formData.append("image", values.image);

                await updateAdmin({ id: data._id, formData }).unwrap();

                toast.success("Profile updated successfully ✅");
                setIsModalOpen(false);
            } catch (err) {
                toast.error(err?.data?.message || err?.message || "Update failed ❌");
            }
        },
    });

    useEffect(() => {
        if (isSuccess) {
            toast.success("Logged out ✅");
            navigate("/");
        }
    }, [isSuccess, navigate]);

    if (isLoading) return <p className="text-center mt-10">Loading...</p>;
    if (isError) return <p className="text-center mt-10 text-red-500">Error loading profile</p>;

    return (
        <div className="min-h-screen flex justify-center items-center bg-gray-100 px-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 overflow-hidden">
                {/* Left */}
                <div className="bg-blue-100 flex flex-col justify-center items-center p-8">
                    <img
                        src={data?.image}
                        alt="profile"
                        className="w-40 h-40 rounded-full border-4 border-white shadow-md mb-6 object-cover"
                    />
                    <h2 className="text-2xl font-bold">{data?.name}</h2>
                    <p className="text-gray-500 text-sm">Administrator</p>
                </div>

                {/* Right */}
                <div className="p-10 flex flex-col justify-center">
                    <h2 className="text-3xl font-bold mb-4">Profile</h2>
                    <p className="text-gray-500 mb-6 text-sm">
                        View your account information and logout securely.
                    </p>

                    <div className="space-y-4 mb-6">
                        <div>
                            <p className="text-xs text-gray-400 uppercase">Email</p>
                            <p className="text-gray-700 font-medium">{data?.email}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-400 uppercase">Mobile</p>
                            <p className="text-gray-700 font-medium">{data?.mobile}</p>
                        </div>
                    </div>

                    {/* Edit Profile Button */}
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold shadow-md w-full mb-4"
                    >
                        Edit Profile
                    </button>

                    {/* Logout Button */}
                    <button
                        onClick={logout}
                        disabled={logoutLoading}
                        className="bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold shadow-md w-full"
                    >
                        <FiLogOut size={18} /> {logoutLoading ? "Logging out..." : "Logout"}
                    </button>
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 relative">
                        <button
                            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
                            onClick={() => setIsModalOpen(false)}
                        >
                            <FiX size={24} />
                        </button>
                        <h2 className="text-2xl font-bold mb-4">Update Profile</h2>
                        <form onSubmit={formik.handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formik.values.name}
                                    onChange={formik.handleChange}
                                    className="w-full border rounded-lg px-3 py-2"
                                />
                                {formik.touched.name && formik.errors.name && (
                                    <p className="text-red-500 text-xs">{formik.errors.name}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formik.values.email}
                                    onChange={formik.handleChange}
                                    className="w-full border rounded-lg px-3 py-2"
                                />
                                {formik.touched.email && formik.errors.email && (
                                    <p className="text-red-500 text-xs">{formik.errors.email}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold">Mobile</label>
                                <input
                                    type="text"
                                    name="mobile"
                                    value={formik.values.mobile}
                                    onChange={formik.handleChange}
                                    className="w-full border rounded-lg px-3 py-2"
                                />
                                {formik.touched.mobile && formik.errors.mobile && (
                                    <p className="text-red-500 text-xs">{formik.errors.mobile}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold">Profile Image</label>
                                <input
                                    type="file"
                                    name="image"
                                    accept="image/*"
                                    onChange={(e) => formik.setFieldValue("image", e.currentTarget.files[0])}
                                    className="w-full border rounded-lg px-3 py-2"
                                />
                                {formik.values.image && (
                                    <img
                                        src={URL.createObjectURL(formik.values.image)}
                                        alt="preview"
                                        className="mt-2 w-24 h-24 object-cover rounded-full border"
                                    />
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={updateLoading}
                                className="bg-green-500 hover:bg-green-600 text-white flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold shadow-md w-full"
                            >
                                <FiEdit size={18} /> {updateLoading ? "Updating..." : "Update"}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminProfile;
