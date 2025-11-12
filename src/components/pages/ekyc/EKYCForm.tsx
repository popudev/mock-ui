"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PersonalInfoStep from "./PersonalInfoStep";
import DocumentUploadStep from "./DocumentUploadStep";
import SelfieStep from "./SelfieStep";
import ReviewStep from "./ReviewStep";
import { CheckCircle2, Circle } from "lucide-react";

type EKYCData = {
  // Thông tin cá nhân
  fullName: string;
  dateOfBirth: string;
  idNumber: string;
  idType: "cccd" | "cmnd" | "passport";
  address: string;
  phoneNumber: string;
  email: string;
  // Tài liệu
  idFrontImage: File | null;
  idBackImage: File | null;
  selfieImage: File | null;
};

const steps = [
  { id: 1, name: "Thông tin cá nhân", icon: CheckCircle2 },
  { id: 2, name: "Tài liệu", icon: Circle },
  { id: 3, name: "Ảnh selfie", icon: Circle },
  { id: 4, name: "Xác nhận", icon: Circle },
];

export default function EKYCForm() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<EKYCData>({
    fullName: "",
    dateOfBirth: "",
    idNumber: "",
    idType: "cccd",
    address: "",
    phoneNumber: "",
    email: "",
    idFrontImage: null,
    idBackImage: null,
    selfieImage: null,
  });

  const updateFormData = (data: Partial<EKYCData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // Mock: Gửi dữ liệu eKYC lên server
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Lưu trạng thái eKYC đã hoàn thành
      if (typeof window !== "undefined") {
        sessionStorage.setItem("ekycCompleted", "true");
      }

      // Chuyển đến dashboard
      router.push("/dashboard");
    } catch (error) {
      console.error("Lỗi khi gửi eKYC:", error);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Progress Steps */}
      <div className="border-b border-gray-100 bg-gray-50 px-6 py-4">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;

            return (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                      isCompleted
                        ? "bg-green-500 text-white"
                        : isActive
                        ? "bg-blue-500 text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <span className="text-sm font-medium">{step.id}</span>
                    )}
                  </div>
                  <span
                    className={`text-xs mt-2 text-center ${
                      isActive ? "text-blue-600 font-medium" : "text-gray-500"
                    }`}
                  >
                    {step.name}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 mx-2 -mt-5 ${isCompleted ? "bg-green-500" : "bg-gray-200"}`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Content */}
      <div className="p-6">
        {currentStep === 1 && (
          <PersonalInfoStep data={formData} onUpdate={updateFormData} onNext={nextStep} />
        )}
        {currentStep === 2 && (
          <DocumentUploadStep data={formData} onUpdate={updateFormData} onNext={nextStep} onPrev={prevStep} />
        )}
        {currentStep === 3 && (
          <SelfieStep data={formData} onUpdate={updateFormData} onNext={nextStep} onPrev={prevStep} />
        )}
        {currentStep === 4 && (
          <ReviewStep data={formData} onSubmit={handleSubmit} onPrev={prevStep} isSubmitting={isSubmitting} />
        )}
      </div>
    </div>
  );
}
