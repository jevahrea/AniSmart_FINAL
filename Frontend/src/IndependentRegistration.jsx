import React, { useState, useEffect } from "react";
import { Stepper, Step, StepLabel, Box } from "@mui/material";
import Register from "./Register";
import UserValidation from "./UserValidation";
import { Link } from "react-router-dom";
import AniSmartLogo from "./logo/anismart-logo.jpg"; // Check if path needs adjustment

const IndependentRegistration = () => {
    const [activeStep, setActiveStep] = useState(0);
    const [barangays, setBarangays] = useState();
    const steps = ["Account Details", "User Verification"];

    const getStepContent = (stepIndex) => {
        switch (stepIndex) {
            case 0:
                return <Register activeStep={activeStep} setActiveStep={setActiveStep} steps={steps} barangays={barangays} />;
            case 1:
                return <UserValidation activeStep={activeStep} setActiveStep={setActiveStep} steps={steps} />;
            default:
                return "unknown step";
        }
    };

    useEffect(() => {
        sessionStorage.removeItem("register_1");
        window.scrollTo(0, 0);
    }, []);

    return (
        <section className="relative min-h-screen w-full flex items-center justify-center py-12 overflow-hidden bg-gray-50">
            {/* 1. Animated Background (Matches Login Style) */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-blue-50 animate-gradient-xy"></div>
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-green-200/20 blur-3xl animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-200/20 blur-3xl animate-pulse delay-1000"></div>
            </div>

            {/* 2. Main Centered Card */}
            <div className="relative z-5 w-full max-w-2xl px-6 md:px-5 py-5 bg-white/80 backdrop-blur-lg shadow-2xl rounded-3xl border border-white/40 mx-2">
                
                {/* Branding Section */}
                <div className="flex flex-col items-center justify-center mb-4">
                    <img 
                        src={AniSmartLogo} 
                        alt="AniSmart Logo" 
                        className="w-20 h-20 object-contain mb-3"
                    />
                    <h1 className="text-4xl font-black  text-gray-900">
                        ANI<span className="text-green-600">SMART</span>
                    </h1>
                    <div className="mt-4 text-center">
                        <h2 className="text-xl font-bold text-gray-800">Account Registration</h2>
                        <p className="text-sm text-gray-500">
                            Already have an account? 
                            <Link to="/login" replace={true} className="text-green-600 hover:text-green-700 font-bold ml-1 transition-colors">
                                Log in
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Stepper Logic */}
                <Box sx={{ width: '100%', mb: 4 }}>
                    <Stepper 
                        alternativeLabel 
                        activeStep={activeStep}
                        sx={{
                            "& .MuiStepIcon-root.Mui-completed": { color: "#16a34a" }, // green-600
                            "& .MuiStepIcon-root.Mui-active": { color: "#16a34a" },
                            "& .MuiStepLabel-label.Mui-active": { fontWeight: 'bold', color: '#16a34a' }
                        }}
                    >
                        {steps.map((label) => (
                            <Step key={label}>
                                <StepLabel>{label}</StepLabel>
                            </Step>
                        ))}
                    </Stepper>
                </Box>

                {/* Content Area */}
                <div className="mt-6">
                    {activeStep === steps.length ? (
                        <div className="flex flex-col items-center text-center space-y-6 py-10">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <p className="text-gray-700 font-medium px-4">
                                Thank you for registering! <br />
                                <span className="text-sm font-normal text-gray-500">
                                    An administrator will review your application. Updates will be sent to your registered email.
                                </span>
                            </p>
                            <Link
                                to={"/"}
                                replace={true}
                                className="font-bold uppercase transition-all rounded-xl bg-gray-100 hover:bg-gray-200 block w-full text-gray-600 py-4 text-xs tracking-widest"
                                onClick={() => sessionStorage.setItem("reset_posts", 1)}
                            >
                                Browse AniSmart
                            </Link>
                        </div>
                    ) : (
                        /* This will render your Register.js form */
                        <div className="bg-transparent">
                            {getStepContent(activeStep)}
                        </div>
                    )}
                </div>

                <footer className="mt-5 pt-6 border-t border-gray-100 text-center">
                    <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold">
                        Secure Registration Portal
                    </p>
                </footer>
            </div>
        </section>
    );
};

export default IndependentRegistration;