import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, User, Hash, Shield, GraduationCap, BookOpen } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { loginUser } from '../redux/userRelated/userHandle';
import Popup from '../components/Popup';

const LoginPage = ({ role }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { status, currentUser, response, error, currentRole } = useSelector(state => state.user);

    const [toggle, setToggle] = useState(false);
    const [guestLoader, setGuestLoader] = useState(false);
    const [loader, setLoader] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");

    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [rollNumberError, setRollNumberError] = useState(false);
    const [studentNameError, setStudentNameError] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();

        if (role === "Student") {
            const rollNum = event.target.rollNumber.value;
            const studentName = event.target.studentName.value;
            const password = event.target.password.value;

            if (!rollNum || !studentName || !password) {
                if (!rollNum) setRollNumberError(true);
                if (!studentName) setStudentNameError(true);
                if (!password) setPasswordError(true);
                return;
            }
            const fields = { rollNum, studentName, password };
            setLoader(true);
            dispatch(loginUser(fields, role));
        } else {
            const email = event.target.email.value;
            const password = event.target.password.value;

            if (!email || !password) {
                if (!email) setEmailError(true);
                if (!password) setPasswordError(true);
                return;
            }

            const fields = { email, password };
            setLoader(true);
            dispatch(loginUser(fields, role));
        }
    };

    const handleInputChange = (event) => {
        const { name } = event.target;
        if (name === 'email') setEmailError(false);
        if (name === 'password') setPasswordError(false);
        if (name === 'rollNumber') setRollNumberError(false);
        if (name === 'studentName') setStudentNameError(false);
    };

    const guestModeHandler = () => {
        const password = "zxc";

        if (role === "Admin") {
            const email = "yogendra@12";
            const fields = { email, password };
            setGuestLoader(true);
            dispatch(loginUser(fields, role));
        } else if (role === "Student") {
            const rollNum = "1";
            const studentName = "Dipesh Awasthi";
            const fields = { rollNum, studentName, password };
            setGuestLoader(true);
            dispatch(loginUser(fields, role));
        } else if (role === "Teacher") {
            const email = "tony@12";
            const fields = { email, password };
            setGuestLoader(true);
            dispatch(loginUser(fields, role));
        }
    };

    useEffect(() => {
        if (status === 'success' || currentUser !== null) {
            if (currentRole === 'Admin') {
                navigate('/Admin/dashboard');
            } else if (currentRole === 'Student') {
                navigate('/Student/dashboard');
            } else if (currentRole === 'Teacher') {
                navigate('/Teacher/dashboard');
            }
        } else if (status === 'failed') {
            setMessage(response);
            setShowPopup(true);
            setLoader(false);
        } else if (status === 'error') {
            setMessage("Network Error");
            setShowPopup(true);
            setLoader(false);
            setGuestLoader(false);
        }
    }, [status, currentRole, navigate, error, response, currentUser]);

    const getRoleIcon = () => {
        switch (role) {
            case 'Admin':
                return <Shield className="w-8 h-8" />;
            case 'Teacher':
                return <BookOpen className="w-8 h-8" />;
            case 'Student':
                return <GraduationCap className="w-8 h-8" />;
            default:
                return <User className="w-8 h-8" />;
        }
    };

    const getRoleColor = () => {
        switch (role) {
            case 'Admin':
                return 'from-blue-600 to-purple-600';
            case 'Teacher':
                return 'from-green-600 to-teal-600';
            case 'Student':
                return 'from-orange-600 to-red-600';
            default:
                return 'from-gray-600 to-gray-700';
        }
    };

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
                            <div className={`w-16 h-16 bg-gradient-to-r ${getRoleColor()} rounded-full flex items-center justify-center mx-auto mb-4`}>
                                {getRoleIcon()}
                            </div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">{role} Login</h1>
                            <p className="text-gray-600">Welcome back! Please enter your details</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {role === "Student" ? (
                                <>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            <Hash className="w-4 h-4 inline mr-2" />
                                            Roll Number
                                        </label>
                                        <Input
                                            type="number"
                                            id="rollNumber"
                                            name="rollNumber"
                                            placeholder="Enter your roll number"
                                            autoComplete="off"
                                            autoFocus
                                            error={rollNumberError}
                                            onChange={handleInputChange}
                                            required
                                        />
                                        {rollNumberError && (
                                            <p className="text-red-600 text-sm mt-1">Roll Number is required</p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            <User className="w-4 h-4 inline mr-2" />
                                            Student Name
                                        </label>
                                        <Input
                                            type="text"
                                            id="studentName"
                                            name="studentName"
                                            placeholder="Enter your name"
                                            autoComplete="name"
                                            error={studentNameError}
                                            onChange={handleInputChange}
                                            required
                                        />
                                        {studentNameError && (
                                            <p className="text-red-600 text-sm mt-1">Name is required</p>
                                        )}
                                    </div>
                                </>
                            ) : (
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
                                        autoFocus
                                        error={emailError}
                                        onChange={handleInputChange}
                                        required
                                    />
                                    {emailError && (
                                        <p className="text-red-600 text-sm mt-1">Email is required</p>
                                    )}
                                </div>
                            )}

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

                            <div className="flex items-center justify-between">
                                <label className="flex items-center">
                                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                                    <span className="ml-2 text-sm text-gray-600">Remember me</span>
                                </label>
                                <Link href="#" className="text-sm text-blue-600 hover:text-blue-700">
                                    Forgot password?
                                </Link>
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
                                        Logging in...
                                    </div>
                                ) : (
                                    "Login"
                                )}
                            </Button>

                            <Button
                                type="button"
                                variant="outline"
                                size="lg"
                                className="w-full"
                                onClick={guestModeHandler}
                                disabled={guestLoader}
                            >
                                {guestLoader ? (
                                    <div className="flex items-center justify-center">
                                        <div className="w-5 h-5 border-2 border-gray-600 border-t-transparent rounded-full animate-spin mr-2"></div>
                                        Please Wait...
                                    </div>
                                ) : (
                                    "Login as Guest"
                                )}
                            </Button>

                            {role === "Admin" && (
                                <div className="text-center text-gray-600">
                                    Don't have an account?{' '}
                                    <Link
                                        to="/Adminregister"
                                        className="text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
                                    >
                                        Sign up
                                    </Link>
                                </div>
                            )}
                        </form>
                    </Card>
                </motion.div>

                {/* Right Side - Info */}
                <motion.div variants={itemVariants} className="hidden lg:flex items-center justify-center">
                    <div className="text-center text-white">
                        <div className={`bg-gradient-to-br ${getRoleColor()} rounded-3xl p-12 shadow-2xl`}>
                            <div className="w-32 h-32 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-8">
                                {getRoleIcon()}
                            </div>
                            <h2 className="text-4xl font-bold mb-4">Welcome Back!</h2>
                            <p className="text-xl text-blue-100 mb-6">
                                Access your {role.toLowerCase()} dashboard and manage your educational journey.
                            </p>
                            <div className="space-y-4 text-left">
                                <div className="flex items-center space-x-3">
                                    <div className="w-2 h-2 bg-white rounded-full"></div>
                                    <span>Secure authentication</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <div className="w-2 h-2 bg-white rounded-full"></div>
                                    <span>Easy access to resources</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <div className="w-2 h-2 bg-white rounded-full"></div>
                                    <span>24/7 availability</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            {/* Loading Backdrop */}
            {guestLoader && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-8 text-center">
                        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-gray-700 font-medium">Please Wait...</p>
                    </div>
                </div>
            )}

            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </div>
    );
};

export default LoginPage;
