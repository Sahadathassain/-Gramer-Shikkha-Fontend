import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Loader2,
  Users,
  UserRoundCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const roles = [
  {
    id: "student",
    title: "Student",
    description:
      "পড়াশোনা করুন, practice করুন এবং নিজের learning progress দেখুন।",
    icon: GraduationCap,
  },
  {
    id: "parent",
    title: "Parent",
    description:
      "সন্তানের পড়াশোনা ও learning progress সম্পর্কে জানতে পারবেন।",
    icon: Users,
  },
  {
    id: "teacher",
    title: "Teacher",
    description:
      "শিক্ষার্থীদের সাহায্য করুন এবং learning content তৈরি করুন।",
    icon: UserRoundCheck,
  },
];

export default function SelectRolePage() {
  const navigate = useNavigate();

  const {
    user,
    saveUserRole,
  } = useAuth();

  const [selectedRole, setSelectedRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleContinue = async () => {
    if (!selectedRole) {
      setError(
        "Continue করার আগে একটি role নির্বাচন করুন।"
      );
      return;
    }

    if (!user) {
      navigate("/login");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await saveUserRole(selectedRole);

      if (selectedRole === "student") {
        navigate("/student/dashboard", {
          replace: true,
        });
      }

      if (selectedRole === "parent") {
        navigate("/parent/dashboard", {
          replace: true,
        });
      }

      if (selectedRole === "teacher") {
        navigate("/teacher/dashboard", {
          replace: true,
        });
      }
    } catch (err) {
      console.error(err);

      setError(
        "Role save করা যায়নি। আবার চেষ্টা করুন।"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-background px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">

        <div className="mx-auto max-w-2xl text-center">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <CheckCircle2 size={28} />
          </div>

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-text sm:text-4xl">
            আপনি কীভাবে Gramer Shikkha ব্যবহার করবেন?
          </h1>

          <p className="mt-3 text-base leading-7 text-text/65">
            আপনার জন্য সঠিক experience তৈরি করতে একটি role নির্বাচন করুন।
          </p>

          {user?.displayName && (
            <p className="mt-3 text-sm font-medium text-primary">
              Welcome, {user.displayName}
            </p>
          )}

        </div>

        {error && (
          <div className="mx-auto mt-7 max-w-xl rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="mt-9 grid gap-5 md:grid-cols-3">

          {roles.map((role) => {
            const Icon = role.icon;

            const isSelected =
              selectedRole === role.id;

            return (
              <button
                key={role.id}
                type="button"
                onClick={() => {
                  setSelectedRole(role.id);
                  setError("");
                }}
                className={`group relative rounded-2xl border bg-white p-6 text-left shadow-sm transition ${
                  isSelected
                    ? "border-primary ring-2 ring-primary/15"
                    : "border-border hover:-translate-y-1 hover:border-primary/30 hover:shadow-md"
                }`}
              >

                {isSelected && (
                  <div className="absolute right-4 top-4">
                    <CheckCircle2
                      size={22}
                      className="text-primary"
                    />
                  </div>
                )}

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    isSelected
                      ? "bg-primary text-white"
                      : "bg-primary/10 text-primary"
                  }`}
                >
                  <Icon size={24} />
                </div>

                <h2 className="mt-5 text-xl font-bold text-text">
                  {role.title}
                </h2>

                <p className="mt-2 text-sm leading-6 text-text/60">
                  {role.description}
                </p>

                <div
                  className={`mt-5 text-sm font-bold ${
                    isSelected
                      ? "text-primary"
                      : "text-text/40"
                  }`}
                >
                  {isSelected
                    ? "Selected"
                    : "Select"}
                </div>

              </button>
            );
          })}

        </div>

        <div className="mx-auto mt-8 max-w-xl">

          <button
            type="button"
            onClick={handleContinue}
            disabled={loading || !selectedRole}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-bold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2
                  size={19}
                  className="animate-spin"
                />
                Saving...
              </>
            ) : (
              <>
                Continue
                <ArrowRight size={19} />
              </>
            )}
          </button>

          <p className="mt-4 text-center text-xs leading-5 text-text/45">
            এই role আপনার account-এর সাথে save করা হবে এবং পরবর্তী login-এ
            ব্যবহার করা হবে।
          </p>

        </div>

      </div>
    </div>
  );
}