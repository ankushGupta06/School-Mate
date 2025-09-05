import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Eye, EyeOff, School, User, Mail, Lock, Shield } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { registerUser } from '../../redux/userRelated/userHandle';
import Popup from '../../components/Popup';

const AdminRegisterPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { status, currentUser, response, error, currentRole } = useSelector(state => state.user);

    const [toggle, setToggle] = useState(false);
    const [loader, setLoader] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");

    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [adminNameError, setAdminNameError] = useState(false);
    const [schoolNameError, setSchoolNameError] = useState(false);
    const role = "Admin";

    const handleSubmit = (event) => {
        event.preventDefault();

        const name = event.target.adminName.value;
        const schoolName = event.target.schoolName.value;
        const email = event.target.email.value;
        const password = event.target.password.value;

        if (!name || !schoolName || !email || !password) {
            if (!name) setAdminNameError(true);
            if (!schoolName) setSchoolNameError(true);
            if (!email) setEmailError(true);
            if (!password) setPasswordError(true);
            return;
        }

        const fields = { name, email, password, role, schoolName };
        setLoader(true);
        dispatch(registerUser(fields, role));
    };

    const handleInputChange = (event) => {
        const { name } = event.target;
        if (name === 'email') setEmailError(false);
        if (name === 'password') setPasswordError(false);
        if (name === 'adminName') setAdminNameError(false);
        if (name === 'schoolName') setSchoolNameError(false);
    };

    useEffect(() => {
        if (status === 'success' || (currentUser !== null && currentRole === 'Admin')) {
            navigate('/Admin/dashboard');
        } else if (status === 'failed') {
            setMessage(response);
            setShowPopup(true);
            setLoader(false);
        } else if (status === 'error') {
            console.log(error);
        }
    }, [status, currentUser, currentRole, navigate, error, response]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
                {/* Left Side - Form */}
                <motion.div variants={itemVariants} className="flex items-center justify-center">
                    <Card className="w-full max-w-md p-8 shadow-2xl">
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Shield className="w-8 h-8 text-white" />
                            </div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Register</h1>
                            <p className="text-gray-600">
                                Create your own school by registering as an admin.
                                <br />
                                You will be able to add students and faculty and manage the system.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <User className="w-4 h-4 inline mr-2" />
                                    Full Name
                                </label>
                                <Input
                                    type="text"
                                    id="adminName"
                                    name="adminName"
                                    placeholder="Enter your name"
                                    autoComplete="name"
                                    autoFocus
                                    error={adminNameError}
                                    onChange={handleInputChange}
                                    required
                                />
                                {adminNameError && (
                                    <p className="text-red-600 text-sm mt-1">Name is required</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <School className="w-4 h-4 inline mr-2" />
                                    School Name
                                </label>
                                <Input
                                    type="text"
                                    id="schoolName"
                                    name="schoolName"
                                    placeholder="Create your school name"
                                    autoComplete="off"
                                    error={schoolNameError}
                                    onChange={handleInputChange}
                                    required
                                />
                                {schoolNameError && (
                                    <p className="text-red-600 text-sm mt-1">School name is required</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <Mail className="w-4 h-4 inline mr-2" />
                                    Email Address
                                </label>
                                <Input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    autoComplete="email"
                                    error={emailError}
                                    onChange={handleInputChange}
                                    required
                                />
                                {emailError && (
                                    <p className="text-red-600 text-sm mt-1">Email is required</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <Lock className="w-4 h-4 inline mr-2" />
                                    Password
                                </label>
                                <div className="relative">
                                    <Input
                                        type={toggle ? 'text' : 'password'}
                                        id="password"
                                        name="password"
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        error={passwordError}
                                        onChange={handleInputChange}
                                        required
                                        className="pr-12"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setToggle(!toggle)}
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                                    >
                                        {toggle ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                                {passwordError && (
                                    <p className="text-red-600 text-sm mt-1">Password is required</p>
                                )}
                            </div>

                            <Button
                                type="submit"
                                variant="primary"
                                size="lg"
                                className="w-full"
                                disabled={loader}
                            >
                                {loader ? (
                                    <div className="flex items-center justify-center">
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                        Registering...
                                    </div>
                                ) : (
                                    "Create Account"
                                )}
                            </Button>

                            <div className="text-center text-gray-600">
                                Already have an account?{' '}
                                <Link
                                    to="/Adminlogin"
                                    className="text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
                                >
                                    Log in
                                </Link>
                            </div>
                        </form>
                    </Card>
                </motion.div>

                {/* Right Side - Image/Info */}
                <motion.div variants={itemVariants} className="hidden lg:flex items-center justify-center">
                    <div className="text-center text-white">
                        <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 rounded-3xl p-12 shadow-2xl">
                            <div className="w-32 h-32 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-8">
                                <School className="w-16 h-16" />
                            </div>
                            <h2 className="text-4xl font-bold mb-4">Start Your School</h2>
                            <p className="text-xl text-blue-100 mb-6">
                                Join thousands of educators who trust our platform to manage their schools efficiently.
                            </p>
                            <div className="grid grid-cols-2 gap-6 text-center">
                                <div>
                                    <div className="text-3xl font-bold">500+</div>
                                    <div className="text-blue-100">Schools</div>
                                </div>
                                <div>
                                    <div className="text-3xl font-bold">50K+</div>
                                    <div className="text-blue-100">Students</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </div>
    );
};

export default AdminRegisterPage;
