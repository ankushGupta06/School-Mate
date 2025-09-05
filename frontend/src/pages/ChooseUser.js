import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, GraduationCap, BookOpen, ArrowRight, Users, School, Award } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../redux/userRelated/userHandle';
import Popup from '../components/Popup';

const ChooseUser = ({ visitor }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const password = "zxc";

    const { status, currentUser, currentRole } = useSelector(state => state.user);

    const [loader, setLoader] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");

    const navigateHandler = (user) => {
        if (user === "Admin") {
            if (visitor === "guest") {
                const email = "yogendra@12";
                const fields = { email, password };
                setLoader(true);
                dispatch(loginUser(fields, user));
            } else {
                navigate('/Adminlogin');
            }
        } else if (user === "Student") {
            if (visitor === "guest") {
                const rollNum = "1";
                const studentName = "Dipesh Awasthi";
                const fields = { rollNum, studentName, password };
                setLoader(true);
                dispatch(loginUser(fields, user));
            } else {
                navigate('/Studentlogin');
            }
        } else if (user === "Teacher") {
            if (visitor === "guest") {
                const email = "tony@12";
                const fields = { email, password };
                setLoader(true);
                dispatch(loginUser(fields, user));
            } else {
                navigate('/Teacherlogin');
            }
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
        } else if (status === 'error') {
            setLoader(false);
            setMessage("Network Error");
            setShowPopup(true);
        }
    }, [status, currentRole, navigate, currentUser]);

    const userTypes = [
        {
            id: "Admin",
            title: "Administrator",
            description: "Manage school data, students, teachers, and system settings",
            icon: <Shield className="w-12 h-12" />,
            color: "from-blue-600 to-purple-600",
            bgColor: "from-blue-50 to-purple-50",
            features: ["User Management", "System Settings", "Reports & Analytics", "Data Control"]
        },
        {
            id: "Student",
            title: "Student",
            description: "Access course materials, view grades, and track your progress",
            icon: <GraduationCap className="w-12 h-12" />,
            color: "from-orange-600 to-red-600",
            bgColor: "from-orange-50 to-red-50",
            features: ["Course Materials", "Grade Tracking", "Attendance", "Assignments"]
        },
        {
            id: "Teacher",
            title: "Teacher",
            description: "Create courses, manage assignments, and track student progress",
            icon: <BookOpen className="w-12 h-12" />,
            color: "from-green-600 to-teal-600",
            bgColor: "from-green-50 to-teal-50",
            features: ["Course Creation", "Student Progress", "Grade Management", "Communication"]
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            {/* Header */}
            <div className="pt-16 pb-8 px-6">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center max-w-4xl mx-auto"
                >
                    <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        Choose Your Role
                    </h1>
                    <p className="text-xl text-gray-600 mb-8">
                        Select your role to access the appropriate dashboard and features
                    </p>
                    
                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
                                <Users className="w-8 h-8 text-white" />
                            </div>
                            <div className="text-2xl font-bold text-gray-900">500+</div>
                            <div className="text-gray-600">Active Users</div>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-3">
                                <School className="w-8 h-8 text-white" />
                            </div>
                            <div className="text-2xl font-bold text-gray-900">50+</div>
                            <div className="text-gray-600">Schools</div>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
                                <Award className="w-8 h-8 text-white" />
                            </div>
                            <div className="text-2xl font-bold text-gray-900">99%</div>
                            <div className="text-gray-600">Satisfaction</div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* User Type Cards */}
            <div className="px-6 pb-16">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8"
                >
                    {userTypes.map((userType, index) => (
                        <motion.div
                            key={userType.id}
                            variants={itemVariants}
                            whileHover={{ y: -8 }}
                            className="group"
                        >
                            <Card 
                                className={`p-8 cursor-pointer transition-all duration-300 hover:shadow-2xl bg-gradient-to-br ${userType.bgColor} border-2 border-transparent hover:border-gray-200`}
                                onClick={() => navigateHandler(userType.id)}
                            >
                                <div className="text-center mb-6">
                                    <div className={`w-20 h-20 bg-gradient-to-r ${userType.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                        <div className="text-white">
                                            {userType.icon}
                                        </div>
                                    </div>
                                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{userType.title}</h2>
                                    <p className="text-gray-600 leading-relaxed">{userType.description}</p>
                                </div>

                                {/* Features */}
                                <div className="space-y-3 mb-6">
                                    {userType.features.map((feature, featureIndex) => (
                                        <div key={featureIndex} className="flex items-center space-x-3">
                                            <div className={`w-2 h-2 bg-gradient-to-r ${userType.color} rounded-full`}></div>
                                            <span className="text-sm text-gray-700">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Action Button */}
                                <Button
                                    variant="primary"
                                    size="lg"
                                    className={`w-full bg-gradient-to-r ${userType.color} hover:shadow-lg transition-all duration-300`}
                                >
                                    {visitor === "guest" ? "Login as Guest" : "Login"}
                                    <ArrowRight className="w-5 h-5 ml-2" />
                                </Button>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Loading Backdrop */}
            {loader && (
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

export default ChooseUser;