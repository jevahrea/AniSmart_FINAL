import React, { useState, useEffect } from "react";
import { TextField, MenuItem } from "@mui/material";
import { Button } from "@material-tailwind/react";
import { axios } from "./config/constants";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import ErrorModal from "./user/components/Modal/ErrorModal";

const schema = z
    .object({
        purok_id: z.string().min(1, { message: "Purok is required" }),
        first_name: z.string().min(1, { message: "First name is required" }).trim(),
        middle_initial: z.any(),
        last_name: z.string().min(1, { message: "Last name is required" }).trim(),
        suffix: z.any(),
        email: z.string().email().trim(),
        password: z.string().min(8, { message: "Minimum of 8 Characters" }).trim(),
        confirm_password: z.string().min(1, { message: "Confirm your password" }).trim(),
    })
    .refine((data) => data.password === data.confirm_password, {
        message: "Passwords don't match",
        path: ["confirm_password"],
    });

const Register = ({ activeStep, steps, setActiveStep }) => {
    const [showModal, setShowModal] = useState("");
    const [isVerifying, setIsVerifying] = useState(false);
    const [puroks, setPuroks] = useState([]);

    const {
        register,
        handleSubmit,
        clearErrors,
        formState: { errors },
        setValue,
        getValues,
        control,
    } = useForm({
        resolver: zodResolver(schema),
    });

    useEffect(() => {
        axios.get(`/api/puroks`).then((res) => {
            setPuroks(res.data ?? []);
        });

        if (sessionStorage.getItem("register_1")) {
            const firstData = JSON.parse(sessionStorage.getItem("register_1"));
            Object.keys(firstData).forEach(key => setValue(key, firstData[key]));
        }
    }, [setValue]);

    const submitHandler = async (data) => {
        setIsVerifying(true);
        try {
            await axios.get(`/api/residents/checkemail?email=${getValues("email")}`);
            sessionStorage.setItem("register_1", JSON.stringify(data));
            setActiveStep((prevActiveStep) => prevActiveStep + 1);
        } catch (error) {
            setShowModal("error");
        } finally {
            setIsVerifying(false);
        }
    };

    return (
        <div className="w-full animate-in fade-in duration-500">
            {/* Header removed to avoid duplication with Parent component */}
            <form className="space-y-5" onSubmit={handleSubmit(submitHandler)}>
                {/* PUROK SELECTION */}
                <Controller
                    name="purok_id"
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Select your Purok"
                            fullWidth
                            select
                            variant="outlined"
                            error={!!errors.purok_id}
                            helperText={errors.purok_id?.message}
                            onChange={(e) => {
                                setValue("purok_id", e.target.value);
                                clearErrors("purok_id");
                            }}
                            value={getValues("purok_id") ?? ""}
                        >
                            {puroks.map((purok) => (
                                <MenuItem key={purok.purok_id} value={String(purok.purok_id)}>
                                    {purok.name}
                                </MenuItem>
                            ))}
                        </TextField>
                    )}
                />

                {/* NAME FIELDS */}
                <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-8">
                        <TextField
                            {...register("first_name")}
                            required
                            label="First Name"
                            fullWidth
                            error={!!errors.first_name}
                            helperText={errors.first_name?.message}
                        />
                    </div>
                    <div className="col-span-4">
                        <TextField
                            {...register("middle_initial")}
                            label="M.I."
                            fullWidth
                        />
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-8">
                        <TextField
                            {...register("last_name")}
                            required
                            label="Last Name"
                            fullWidth
                            error={!!errors.last_name}
                            helperText={errors.last_name?.message}
                        />
                    </div>
                    <div className="col-span-4">
                        <TextField
                            {...register("suffix")}
                            label="Suffix"
                            fullWidth
                        />
                    </div>
                </div>

                {/* EMAIL */}
                <TextField
                    {...register("email")}
                    required
                    label="Email Address"
                    fullWidth
                    type="email"
                    error={!!errors.email}
                    helperText={errors.email?.message}
                />

                {/* PASSWORDS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <TextField
                        {...register("password")}
                        required
                        type="password"
                        label="Password"
                        fullWidth
                        error={!!errors.password}
                        helperText={errors.password?.message}
                    />
                    <TextField
                        {...register("confirm_password")}
                        required
                        type="password"
                        label="Confirm Password"
                        fullWidth
                        error={!!errors.confirm_password}
                        helperText={errors.confirm_password?.message}
                    />
                </div>

                {/* ACTION BUTTON */}
                <div className="pt-4">
                    <Button
                        type="submit"
                        disabled={isVerifying}
                        variant="filled"
                        fullWidth
                        className="bg-green-600 hover:bg-green-700 py-4 shadow-xl shadow-green-200/50 flex items-center justify-center capitalize text-lg font-bold rounded-xl transition-all active:scale-95"
                    >
                        {isVerifying ? "Verifying..." : "Continue to Verification"}
                    </Button>
                </div>
            </form>

            <ErrorModal
                isOpen={showModal === "error"}
                closeModal={setShowModal}
                title="Email already exists"
                message={"The given email is already registered."}
            />
        </div>
    );
};

export default Register;