'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldError,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

import { createUser, loginUser } from "@/lib/actions"
import { RegisterSchema, LoginSchema } from '@/lib/schema'


type RegisterFormValues = z.infer<typeof RegisterSchema>;
// type LoginFormValues = z.infer<typeof LoginSchema>;
type CombinedFormValues = RegisterFormValues;

type Props = {
    mode: "login" | "register";
};


const AuthForm = ({ mode }: Props) => {

    const router = useRouter();
    const [status, setStatus] = useState<{ success: boolean; message: string } | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);


    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm<CombinedFormValues>({
        resolver: zodResolver(RegisterSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            phone: "",
        }
    });

    const onSubmit = async (data: CombinedFormValues) => {
        // setStatus(null);
        // setIsSubmitting(true);
        console.log("test")
        try {
            if (mode === 'login') {
                console.log(data)
                const res = await loginUser({
                    email: data.email,
                    password: data.password
                });
                setStatus(res);
                if (res.success) {
                    toast.success("Login successfully")
                    setTimeout(() => {
                        router.push("/");
                    }, 1500);
                }
            } else {
                console.log(data)
                const res = await createUser(data);
                setStatus(res);
                if (res.success) {
                    toast.success("User be save successfully", {
                        style: {
                            background: '#22c55e',
                            color: '#ffffff'
                        }
                    })
                    reset();
                    setTimeout(() => {
                        router.push("/login");
                    }, 1500);
                }
            }
        } catch (error) {
            console.error("Auth action error:", error);
            setStatus({ success: false, message: "An unexpected error occurred. Please try again." });
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <section className="min-h-screen flex items-center justify-center bg-muted/30 px-4 py-12">
            <Card className="w-full max-w-md mx-auto shadow-lg border">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold tracking-tight text-center">
                        {mode === "login" ? "Welcome Back" : "Create an Account"}
                    </CardTitle>
                    <CardDescription className="text-center">
                        {mode === "login"
                            ? "Enter your credentials to access your account"
                            : "Enter your details below to set up your new account"
                        }
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <FieldGroup className="space-y-4">
                            {mode === "register" && (
                                <Field data-invalid={!!errors.name}>
                                    <FieldLabel htmlFor="form-name">Full Name</FieldLabel>
                                    <Input
                                        id="form-name"
                                        type="text"
                                        placeholder="John Doe"
                                        {...register("name")}
                                    />
                                    <FieldError errors={[errors.name]} />
                                </Field>
                            )}

                            <Field data-invalid={!!errors.email}>
                                <FieldLabel htmlFor="form-email">Email Address</FieldLabel>
                                <Input
                                    id="form-email"
                                    type="email"
                                    placeholder="john@example.com"
                                    {...register("email")}
                                />
                                {mode === "register" && (
                                    <FieldDescription>
                                        We&apos;ll never share your email with anyone.
                                    </FieldDescription>
                                )}
                                <FieldError errors={[errors.email]} />
                            </Field>

                            <Field data-invalid={!!errors.password}>
                                <FieldLabel htmlFor="form-password">Password</FieldLabel>
                                <Input
                                    id="form-password"
                                    type="password"
                                    placeholder="••••••••"
                                    {...register("password")}
                                />
                                <FieldError errors={[errors.password]} />
                            </Field>

                            {mode === "register" && (
                                <Field data-invalid={!!errors.phone}>
                                    <FieldLabel htmlFor="form-phone">Phone Number</FieldLabel>
                                    <Input
                                        id="form-phone"
                                        type="tel"
                                        placeholder="+1 (555) 123-4567"
                                        {...register("phone")}
                                    />
                                    <FieldError errors={[errors.phone]} />
                                </Field>
                            )}

                            {/* {status && (
                                <div 
                                    className={`p-3 rounded-lg text-sm font-medium border text-center transition-all ${
                                        status.success 
                                            ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" 
                                            : "bg-destructive/10 text-destructive border-destructive/20"
                                    }`}
                                >
                                    {mode=="register" ? toast.success("User be save successfully"): toast.success("Login successfully")}
                                </div>
                            )} */}

                            <Button type="submit" className="w-full font-semibold" disabled={isSubmitting}
                            >
                                {isSubmitting
                                    ? "Please wait..."
                                    : (mode === "login" ? "Sign In" : "Sign Up")
                                }
                            </Button>
                        </FieldGroup>
                    </form>
                </CardContent>
                <CardFooter className="flex flex-col gap-4 text-center pb-8">
                    <div className="text-sm text-muted-foreground">
                        {mode === "login" ? (
                            <>
                                Don&apos;t have an account?{" "}
                                <Link href="/register" className="text-primary hover:underline font-semibold transition-colors">
                                    Register
                                </Link>
                            </>
                        ) : (
                            <>
                                Already have an account?{" "}
                                <Link href="/login" className="text-primary hover:underline font-semibold transition-colors">
                                    Login
                                </Link>
                            </>
                        )}
                    </div>
                </CardFooter>
            </Card>
        </section>
    )
}

export default AuthForm