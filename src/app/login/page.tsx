"use client";
import React from "react";
import {
  Form,
  FormControl,
  
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, loginSchemaForm } from "@/schema/login.schema";
import { signIn } from "next-auth/react";

export default function Login() {

  const form = useForm<loginSchemaForm>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  async function handlelogin(values: loginSchemaForm) {
    const response = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
      callbackUrl: "/",
    });
    if (response?.ok) {
      toast.success("you are logedIn succefuly", {
        position: "top-center",
        duration: 3000,
      });
      window.location.href = "/"
    } else {
      toast.error(response?.error, { position: "top-center", duration: 3000 });
    }

    // try {
    //   let res = await axios.post(
    //     "https://ecommerce.routemisr.com/api/v1/auth/signin",
    //     values
    //   );
    //   if (res.data.message === "success") {
    //     toast.success("you logedin succefuly", {
    //       position: "top-center",
    //       duration: 3000,
    //     });
    //     router.push("/");
    //   }
    // } catch (err) {
    //   toast.error(err.response.data.message, {
    //     position: "top-center",
    //     duration: 3000,
    //   });
    // }
  }

  return (
    <>
      <div className="w-1/2 mx-auto my-12">
        <h1 className="text-3xl text-center font-bold my-4">Login now</h1>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handlelogin)}>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email:</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>password:</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button className="mt-4 cursor-pointer w-full">Login now</Button>
          </form>
        </Form>
      </div>
    </>
  );
}
