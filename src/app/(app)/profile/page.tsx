
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  auth,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  verifyOtp,
} from "@/lib/firebase";
import type { ConfirmationResult } from "firebase/auth";
import { indianStates } from "@/lib/data";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { updateUserProfile, sendVerificationOtp } from "./actions";

// Assume we get current user data. In a real app, this would be fetched.
const currentUser = {
  fullName: "Usman",
  email: "student@example.com",
  phoneNumber: "+919876543210",
  state: "Rajasthan",
  district: "Jaipur",
};

const formSchema = z
  .object({
    fullName: z.string().min(2, { message: "Full name is required." }),
    email: z.string().email({ message: "Invalid email address." }).optional().or(z.literal('')),
    phoneNumber: z.string().regex(/^\+91[6-9]\d{9}$/, {
      message: "Phone number must be valid and start with +91.",
    }),
    password: z.string().min(6, "Password must be at least 6 characters.").optional().or(z.literal('')),
    reenterPassword: z.string().optional().or(z.literal('')),
    country: z.string(),
    state: z.string().min(1, { message: "State is required." }),
    district: z.string().min(1, { message: "District is required." }),
    otp: z.string().optional(),
  })
  .refine((data) => data.password === data.reenterPassword, {
    message: "Passwords don't match",
    path: ["reenterPassword"],
  });

type FormValues = z.infer<typeof formSchema>;

export default function ProfilePage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [selectedState, setSelectedState] = useState(currentUser.state);
  const [districts, setDistricts] = useState<string[]>([]);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ...currentUser,
      password: "",
      reenterPassword: "",
      country: "India",
      otp: "",
    },
  });

  useEffect(() => {
    const stateData = indianStates.find((s) => s.name === selectedState);
    setDistricts(stateData ? stateData.districts : []);
  }, [selectedState]);

  const handleStateChange = (stateName: string) => {
    setSelectedState(stateName);
    const stateData = indianStates.find((s) => s.name === stateName);
    setDistricts(stateData ? stateData.districts : []);
    form.setValue("state", stateName);
    form.setValue("district", "");
  };

  const setupRecaptcha = () => {
    if (!(window as any).recaptchaVerifier) {
      (window as any).recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
        size: "invisible",
        callback: () => {},
      });
    }
    return (window as any).recaptchaVerifier;
  };

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    const phoneChanged = values.phoneNumber !== currentUser.phoneNumber;
    const passwordChanged = !!values.password;
    const needsVerification = phoneChanged || passwordChanged;

    if (needsVerification && isOtpSent) {
      if (!confirmationResult || !values.otp) {
        toast({ variant: "destructive", title: "Error", description: "Please enter the OTP." });
        setIsLoading(false);
        return;
      }
      try {
        await verifyOtp(confirmationResult, values.otp);
        const result = await updateUserProfile(values);
        if (result.success) {
          toast({ title: "Success!", description: "Your profile has been updated successfully." });
          setIsOtpSent(false);
          // In a real app, you'd update the currentUser state and clear passwords
          form.reset({ ...values, password: '', reenterPassword: '', otp: '' });
        } else {
          toast({ variant: "destructive", title: "Update Failed", description: result.error });
        }
      } catch (error) {
        toast({ variant: "destructive", title: "Error", description: "Invalid OTP. Please try again." });
      } finally {
        setIsLoading(false);
      }
      return;
    }

    if (needsVerification && !isOtpSent) {
      try {
        const appVerifier = setupRecaptcha();
        // If phone changed, verify new number. Otherwise, verify with old number for password change.
        const numberToVerify = values.phoneNumber;
        const result = await signInWithPhoneNumber(numberToVerify, appVerifier);
        setConfirmationResult(result);
        setIsOtpSent(true);
        let description = "An OTP has been sent to your phone number for verification.";
        if (phoneChanged) {
            description = "An OTP has been sent to your new phone number."
        } else if (passwordChanged) {
            description = "For security, an OTP has been sent to your phone to verify your password change."
        }
        toast({ title: "Verification Required", description });
      } catch (error) {
        toast({ variant: "destructive", title: "Error", description: "Failed to send OTP. Please check the number and try again." });
        if ((window as any).recaptchaVerifier) {
            (window as any).recaptchaVerifier.clear();
        }
      } finally {
        setIsLoading(false);
      }
      return;
    }

    // Default case: Just update the profile, no sensitive changes
    const result = await updateUserProfile(values);
    if (result.success) {
      toast({ title: "Success!", description: "Your profile has been updated." });
    } else {
      toast({ variant: "destructive", title: "Update Failed", description: result.error });
    }
    setIsLoading(false);
  }

  return (
    <div className="container mx-auto py-4">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Manage Profile</h1>
        <p className="text-muted-foreground">
          Update your personal information.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Personal Details</CardTitle>
          <CardDescription>
            This information will be used for your account.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <CardContent>
              {isOtpSent ? (
                 <FormField
                    control={form.control}
                    name="otp"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Enter OTP to confirm changes</FormLabel>
                        <FormControl>
                          <Input placeholder="6-digit code" {...field} maxLength={6} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
              ) : (
                <div className="grid gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                            <Input placeholder="John Doe" {...field} />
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
                            <FormLabel>Email (Optional)</FormLabel>
                            <FormControl>
                            <Input type="email" placeholder="m@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                  </div>
                  <FormField
                        control={form.control}
                        name="phoneNumber"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                            <Input type="tel" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <FormField
                      control={form.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>New Password (Optional)</FormLabel>
                          <FormControl>
                            <Input type="password" {...field} placeholder="Leave blank to keep current password"/>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="reenterPassword"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Re-enter New Password</FormLabel>
                          <FormControl>
                            <Input type="password" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                     <FormField
                        control={form.control}
                        name="country"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Country</FormLabel>
                            <FormControl>
                                <Input {...field} disabled />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    <FormField
                      control={form.control}
                      name="state"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>State</FormLabel>
                          <Select
                            onValueChange={handleStateChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a state" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {indianStates.map((s) => (
                                <SelectItem key={s.name} value={s.name}>
                                  {s.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="district"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>District</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            value={field.value}
                            disabled={!selectedState}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a district" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {districts.map((d) => (
                                <SelectItem key={d} value={d}>
                                  {d}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              )}
               <div id="recaptcha-container"></div>
            </CardContent>
            <CardFooter className="border-t px-6 py-4">
              <Button type="submit" disabled={isLoading}>
                 {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                 {isOtpSent ? "Verify & Save" : "Save Changes"}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}

    
