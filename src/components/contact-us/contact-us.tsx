"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";
import React from "react";
import ThankYou from "./thank-you";
const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone_number: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  looking_for: z.string(),
  city: z.string(),
  budget_preference: z.string(),
});

export default function ContactUs() {
  const [page, setPage] = React.useState(1);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone_number: "",
      email: "",
      looking_for: "furniture_packages",
      city: "mumbai",
      budget_preference: "5-10_lakhs",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: z.infer<typeof formSchema>) => {
      try {
        console.log(data);
        const response = await axios.post("/api/your-endpoint", data); // Replace '/api/your-endpoint' with your actual API endpoint
        console.log("Response:", response.data);
      } catch (error) {
        console.error("Error:", error);
        throw error;
      }
    },
    onSuccess: () => {
      console.log("success");
      form.reset();
      setPage(2);
    },
    onError: (error) => {
      console.log("error");
      console.log(error);
      setPage(1);
    },
    retry: 2,
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    mutation.mutate(values);
  }

  return (
    <div className="min-h-screen bg-black p-4 flex items-center justify-center">
      {page === 1 && (
        <Card className="w-full max-w-lg border-zinc-800 bg-zinc-950 text-white">
          <CardHeader className="relative border-b border-zinc-800 pb-6">
            <CardTitle className="text-2xl font-bold">Contact Us</CardTitle>
            <CardDescription className="text-zinc-400">
              Fill out the form below and we&apos;ll get back to you shortly.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[#C4EA00]">Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter your name"
                          className="border-zinc-800 bg-zinc-900"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone_number"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[#C4EA00]">
                        Phone Number
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter your phone number"
                          className="border-zinc-800 bg-zinc-900"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[#C4EA00]">Email ID</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter your email"
                          type="email"
                          className="border-zinc-800 bg-zinc-900"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="looking_for"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[#C4EA00]">
                        Looking for?
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="border-zinc-800 bg-zinc-900">
                            <SelectValue placeholder="Select service" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="border-zinc-800 bg-zinc-950 text-white">
                          <SelectItem value="furniture_packages">
                            Furniture Packages
                          </SelectItem>
                          <SelectItem value="interior_packages">
                            Interior Packages
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[#C4EA00]">City</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="border-zinc-800 bg-zinc-900">
                            <SelectValue placeholder="Select city" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="border-zinc-800 bg-zinc-950 text-white">
                          <SelectItem value="mumbai">Mumbai</SelectItem>
                          <SelectItem value="pune">Pune</SelectItem>
                          <SelectItem value="bangalore">Bangalore</SelectItem>
                          <SelectItem value="goa">Goa</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="budget_preference"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[#C4EA00]">
                        Budget Preference
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="border-zinc-800 bg-zinc-900 ">
                            <SelectValue placeholder="Select budget" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="border-zinc-800 bg-zinc-950 text-white">
                          <SelectItem value="5-10_lakhs">5-10 Lakhs</SelectItem>
                          <SelectItem value="10-15_lakhs">
                            10-15 Lakhs
                          </SelectItem>
                          <SelectItem value="15-25_lakhs">
                            15-25 Lakhs
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="w-full bg-[#C4EA00] text-black hover:bg-[#a3c100] transition-colors"
                >
                  Submit Now
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      )}
      {page === 2 && <ThankYou />}
    </div>
  );
}
