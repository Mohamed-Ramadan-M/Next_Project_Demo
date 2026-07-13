// 'use server'

// import { RegisterSchema ,LoginSchema } from '@/lib/schema';
// import { redirect } from 'next/navigation';
// import { FormValues } from './../_components/auth_form'

// export async function createUser( formData: FormData ) {
//     // const schema = mode === 'login' ? LoginSchema : RegisterSchema;
//     // 1. Validation
//     const result = RegisterSchema.safeParse(formData);
//     if (!result.success) {
//         return {
//             success: false,
//             errors: result.error.flatten().fieldErrors,
//         };
//     }
//     console.log("save user", result.data);
//     redirect('/login');
//     return{ success: true}
// }

// export async function loginUser (formData: FormData){
    
//     const result =  LoginSchema.safeParse(formData)

//     if (!result.success) {
//         return {
//             success: false,
//             errors: result.error.flatten().fieldErrors,
//         };
//     }

//     console.log("Login success", result.data);
//     redirect('/register');

// }

'use server'

import { RegisterSchema, LoginSchema } from '@/lib/schema';
import { z } from 'zod';

// Standard Next.js pattern to persist variables across hot reloading in development
const globalForUsers = global as unknown as { users: z.infer<typeof RegisterSchema>[] };
if (!globalForUsers.users) {
  globalForUsers.users = [];
}
const users = globalForUsers.users;

export async function createUser(data: z.infer<typeof RegisterSchema>) {
    // Validation
    const result = RegisterSchema.safeParse(data);
    if (!result.success) {
        return {
            success: false,
            message: "Validation failed",
            errors: result.error.flatten().fieldErrors,
        };
    }

    const { email } = result.data;

    const userExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (userExists) {
        return {
            success: false,
            message: "User with this email already exists",
        };
    }


    users.push(result.data);
    console.log("Registered user:", result.data.email);

    return {
        success: true,
        message: "Registration successful! You can now log in."
    };
}

export async function loginUser(data: z.infer<typeof LoginSchema>) {
    // Validation
    const result = LoginSchema.safeParse(data);
    if (!result.success) {
        return {
            success: false,
            message: "Validation failed",
            errors: result.error.flatten().fieldErrors,
        };
    }

    const { email, password } = result.data;

    // Find the user
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
        return {
            success: false,
            message: "This email is not registered.",
        };
    }

    // Verify password
    if (user.password !== password) {
        return {
            success: false,
            message: "Incorrect password.",
        };
    }

    console.log("Login success for:", email);
    return {
        success: true,
        message: "Login successful! Welcome back.",
        user: {
            name: user.name,
            email: user.email,
        }
    };
}
