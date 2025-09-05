import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, Users, BookOpen, Shield, ArrowRight, Star } from 'lucide-react';
import Button from '../components/ui/Button';
import Students from "../assets/students.jpg";
import { blue } from '@mui/material/colors';

const Homepage = () => {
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

    const features = [
        {
            icon: <GraduationCap className="w-8 h-8" />,
            title: "Student Management",
            description: "Efficiently manage student records, attendance, and performance tracking"
        },
        {
            icon: <Users className="w-8 h-8" />,
            title: "Faculty Management",
            description: "Organize teachers and staff with comprehensive role management"
        },
        {
            icon: <BookOpen className="w-8 h-8" />,
            title: "Class Organization",
            description: "Streamline class schedules, subjects, and academic planning"
        },
        {
            icon: <Shield className="w-8 h-8" />,
            title: "Secure Access",
            description: "Role-based access control with secure authentication"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            {/* Navigation */}
            <nav className="absolute top-0 left-0 right-0 z-50 p-6">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center space-x-3"
                    >
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                            <GraduationCap className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-2xl font-bold text-gray-900">School-Mate</span>
                    </motion.div>
                    
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="hidden md:flex items-center space-x-6"
                    >
                        <Link to="/Adminregister" className="text-gray-600 hover:text-gray-900 transition-colors duration-200">
                            Sign Up
                        </Link>
                        <Link to="/choose">
                            <Button variant="outline" style={{ color: 'blue' }} size="sm">Login</Button>
                        </Link>
                    </motion.div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="pt-32 pb-16 px-6">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
                >
                    {/* Left Side - Content */}
                    <motion.div variants={itemVariants} className="space-y-8">
                        <div className="space-y-4">
                            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                                A multifunctional{' '}
                                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                    School Management
                                </span>
                                <br />
                                System
                            </h1>
                            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
                                The platform streamlines school management by organizing classes and enabling the easy addition of students and faculty. It allows seamless tracking of attendance, performance evaluation, and feedback delivery, while also providing quick access to records, marks, and effortless communication tools.
                            </p>
                        </div>

                        {/* Features Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * index }}
                                    className="flex items-start space-x-3 p-4 bg-white bg-opacity-50 rounded-xl backdrop-blur-sm"
                                >
                                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                                        {feature.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                                        <p className="text-sm text-gray-600">{feature.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link to="/choose">
                                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                                    Get Started
                                    <ArrowRight className="w-5 h-5 ml-2" />
                                </Button>
                            </Link>
                            {/* <Link to="/chooseasguest">
                                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                                    Try as Guest
                                </Button>
                            </Link> */}
                        </div>

                        {/* Trust Indicators */}
                        <div className="flex items-center space-x-6 pt-4">
                            <div className="flex items-center space-x-2">
                                <div className="flex">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                                    ))}
                                </div>
                                <span className="text-sm text-gray-600">4.9/5 rating</span>
                            </div>
                            <div className="text-sm text-gray-600">
                                <span className="font-semibold">500+</span> schools trust us
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side - Image */}
                    <motion.div variants={itemVariants} className="relative">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-3xl transform rotate-3 scale-105 opacity-20"></div>
                            <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
                                <img 
                                    src={Students} 
                                    alt="Students learning" 
                                    className="w-full h-auto"
                                />
                            </div>
                        </div>
                        
                        {/* Floating Stats */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5 }}
                            className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-lg"
                        >
                            <div className="text-center">
                                <div className="text-2xl font-bold text-blue-600">50K+</div>
                                <div className="text-sm text-gray-600">Students</div>
                            </div>
                        </motion.div>
                        
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.7 }}
                            className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-lg"
                        >
                            <div className="text-center">
                                <div className="text-2xl font-bold text-purple-600">500+</div>
                                <div className="text-sm text-gray-600">Schools</div>
                            </div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Bottom CTA */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 py-16 px-6"
            >
                <div className="max-w-4xl mx-auto text-center text-white">
                    <h2 className="text-3xl font-bold mb-4">Manage your school</h2>
                    <p className="text-xl text-blue-100 mb-8">
                        Join our platform to manage school data effectively.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/Adminregister">
                            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
                                Create Account
                            </Button>
                        </Link>
                        <Link to="/choose">
                            <Button variant="primary" size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                                Learn More
                            </Button>
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Homepage;
