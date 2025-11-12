import EKYCForm from "@/components/pages/ekyc/EKYCForm";
import EKYCHeader from "@/components/pages/ekyc/EKYCHeader";

export default function EKYCPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <EKYCHeader />
        <EKYCForm />
      </div>
    </div>
  );
}
