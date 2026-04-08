"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardDescription,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { signIn } from "@/lib/auth/auth-client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [Loading, setLoading] = useState(false);

  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await signIn.email({
        email,
        password,
      });
      if (result.error) {
        setError(
          result.error.message ?? "Failed to Sign In. Please try again.",
        );
      } else {
        // Handle successful sign-in
        router.push("/dashboard");
      }
    } catch (err) {
      setError("Failed to Sign In. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)]  items-center justify-center p-4 ">
      <Card className="w-full max-w-md border-gray-200 shadow-lg">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-black">
            Sign In
          </CardTitle>
          <CardDescription className="text-gray-600">
            enter your credentials to access your account and start tracking
            your job applications, It's quick and easy!
          </CardDescription>
        </CardHeader>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div>
              <label htmlFor="email" className="text-gray-700">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ahmed@alsaadi.com   required"
                className="border-gray-300 focus:border-primary focus:ring-primary w-full rounded-md border p-2 focus:outline-none focus:ring-2 focus:ring-offset-2"
              />
            </div>
            <div>
              <label htmlFor="password" className="text-gray-700">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password required "
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                className="border-gray-300 focus:border-primary focus:ring-primary w-full rounded-md border p-2 focus:outline-none focus:ring-2 focus:ring-offset-2"
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button
              disabled={Loading}
              type="submit"
              className="w-full rounded bg-primary  hover:bg-primary/90"
            >
              {Loading ? "Signing In..." : "Sign In"}
            </Button>
            <p className="text-center text-sm text-gray-600">
              Don't have an account?{" "}
              <Link
                href="/sign-up"
                className="font-medium text-primary hover:underline"
              >
                Sign Up
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
