import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { deleteUser, updateUser } from '../../redux/userRelated/userHandle';
import { authLogout } from '../../redux/userRelated/userSlice';

const AdminProfile = () => {
    const [isEditing, setIsEditing] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { currentUser } = useSelector((state) => state.user);

    const [name, setName] = useState(currentUser.name);
    const [email, setEmail] = useState(currentUser.email);
    const [password, setPassword] = useState("");
    const [schoolName, setSchoolName] = useState(currentUser.schoolName);

    const fields = password === "" ? { name, email, schoolName } : { name, email, password, schoolName };

    const submitHandler = (event) => {
        event.preventDefault();
        dispatch(updateUser(fields, currentUser._id, "Admin"));
        setIsEditing(false);
        setPassword("");
    };

    const deleteHandler = () => {
        try {
            dispatch(deleteUser(currentUser._id, "Students"));
            dispatch(deleteUser(currentUser._id, "Admin"));
            dispatch(authLogout());
            navigate('/');
        } catch (error) {
            console.error(error);
        }
    };

    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.3 } }
    };

    return (
        <div className="space-y-6 p-6">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-6"
            >
                {/* Profile Header */}
                <motion.div variants={itemVariants}>
                    <Card className="p-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                        <div className="flex items-center space-x-6">
                            <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-4xl font-bold">
                                {currentUser.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold mb-2">{currentUser.name}</h1>
                                <p className="text-blue-100 text-lg">Administrator</p>
                                <p className="text-blue-100">{currentUser.schoolName}</p>
                            </div>
                        </div>
                    </Card>
                </motion.div>

                {/* Profile Information */}
                <motion.div variants={itemVariants}>
                    <Card>
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold text-gray-900">Profile Information</h2>
                                <Button
                                    variant={isEditing ? "outline" : "primary"}
                                    onClick={() => setIsEditing(!isEditing)}
                                >
                                    {isEditing ? "Cancel" : "Edit Profile"}
                                </Button>
                            </div>

                            {!isEditing ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <div>
                                            <label className="text-sm font-medium text-gray-600">Full Name</label>
                                            <p className="text-lg text-gray-900 font-medium">{currentUser.name}</p>
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium text-gray-600">Email Address</label>
                                            <p className="text-lg text-gray-900 font-medium">{currentUser.email}</p>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="text-sm font-medium text-gray-600">School Name</label>
                                            <p className="text-lg text-gray-900 font-medium">{currentUser.schoolName}</p>
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium text-gray-600">Role</label>
                                            <p className="text-lg text-gray-900 font-medium">Administrator</p>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <motion.form
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    onSubmit={submitHandler}
                                    className="space-y-6"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Full Name
                                            </label>
                                            <Input
                                                type="text"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                placeholder="Enter your name"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Email Address
                                            </label>
                                            <Input
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="Enter your email"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                School Name
                                            </label>
                                            <Input
                                                type="text"
                                                value={schoolName}
                                                onChange={(e) => setSchoolName(e.target.value)}
                                                placeholder="Enter your school name"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                New Password (Optional)
                                            </label>
                                            <Input
                                                type="password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                placeholder="Enter new password"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex space-x-4">
                                        <Button type="submit" variant="primary">
                                            Update Profile
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => {
                                                setIsEditing(false);
                                                setName(currentUser.name);
                                                setEmail(currentUser.email);
                                                setSchoolName(currentUser.schoolName);
                                                setPassword("");
                                            }}
                                        >
                                            Reset
                                        </Button>
                                    </div>
                                </motion.form>
                            )}
                        </div>
                    </Card>
                </motion.div>

                {/* Danger Zone */}
                <motion.div variants={itemVariants}>
                    <Card className="border-red-200 bg-red-50">
                        <div className="p-6">
                            <h3 className="text-xl font-semibold text-red-900 mb-4">Danger Zone</h3>
                            <p className="text-red-700 mb-4">
                                Once you delete your account, there is no going back. Please be certain.
                            </p>
                            <Button
                                variant="danger"
                                onClick={deleteHandler}
                                className="bg-red-600 hover:bg-red-700"
                            >
                                Delete Account
                            </Button>
                        </div>
                    </Card>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default AdminProfile;