import React from "react";
import {
  ArrowRight,
  GraduationCap,
  Users,
  UserRoundCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const roles = [
  {
    title: "Student",
    description: "শিখুন, অনুশীলন করুন এবং নিজের অগ্রগতি দেখুন।",
    icon: GraduationCap,
    path: "/register/student",
  },
  {
    title: "Parent",
    description: "সন্তানের পড়াশোনা ও শেখার অগ্রগতি দেখুন।",
    icon: Users,
    path: "/register/parent",
  },
  {
    title: "Teacher",
    description: "শিক্ষার্থীদের সাহায্য করুন এবং শিক্ষা কনটেন্ট তৈরি করুন।",
    icon: UserRoundCheck,
    path: "/register/teacher",
  },
];

export default function RegisterPage() {
  return (
    <div className="min-h-[calc(100vh-72px)] bg-background px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-primary">
            Gramer Shikkha
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
            আপনার অ্যাকাউন্ট তৈরি করুন
          </h1>

          <p className="mt-3 text-base leading-7 text-text/65">
            প্রথমে আপনার ভূমিকা নির্বাচন করুন। এরপর আপনার জন্য উপযুক্ত
            registration form দেখানো হবে।
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {roles.map((role) => {
            const Icon = role.icon;

            return (
              <Link
                key={role.title}
                to={role.path}
                className="group rounded-2xl border border-border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon size={24} />
                </div>

                <h2 className="mt-5 text-xl font-bold text-text">
                  {role.title}
                </h2>

                <p className="mt-2 min-h-[48px] text-sm leading-6 text-text/65">
                  {role.description}
                </p>

                <div className="mt-6 flex items-center gap-2 font-semibold text-primary">
                  Continue
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Login */}
        <div className="mt-10 text-center">
          <p className="text-sm text-text/65">
            ইতিমধ্যে অ্যাকাউন্ট আছে?{" "}
            <Link
              to="/login"
              className="font-bold text-primary hover:underline"
            >
              Login করুন
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}