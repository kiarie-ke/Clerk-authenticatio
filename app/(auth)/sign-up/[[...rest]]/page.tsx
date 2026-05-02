import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create an account</h1>
          <p className="text-gray-600">Get started with ClerkAuth today</p>
        </div>
        <SignUp
          forceRedirectUrl="/dashboard"
          appearance={{
            elements: {
              rootBox: "w-full",
              card: "bg-white rounded-2xl shadow-xl border border-gray-100 p-8",
              headerTitle: "hidden",
              headerSubtitle: "hidden",
              socialButtonsBlockButton:
                "w-full py-3 px-4 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2",
              socialButtonsBlockButtonText: "font-medium",
              formFieldLabel: "block text-sm font-medium text-gray-700 mb-1",
              formFieldInput:
                "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200",
              formButtonPrimary:
                "w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-all duration-200 shadow-sm",
              footerActionText: "text-gray-600",
              footerActionLink: "text-indigo-600 hover:text-indigo-700 font-medium",
              formFieldErrorText: "text-red-500 text-sm mt-1",
              dividerLine: "bg-gray-200",
              dividerText: "text-gray-500 text-sm",
              identityPreviewText: "text-gray-700",
              identityPreviewEditButton: "text-indigo-600 hover:text-indigo-700",
              alertText: "text-red-600 text-sm",
              formFieldInputShowPasswordButton: "text-gray-500 hover:text-gray-700",
              otpCodeFieldInput: "w-12 h-12 text-center border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500",
            },
            layout: {
              socialButtonsPlacement: "top",
              shimmer: false,
            },
          }}
        />
      </div>
    </div>
  );
}