"use client";

import { useState } from "react";
import { ArrowRight, AlertCircle } from "lucide-react";

type EKYCData = {
  fullName: string;
  dateOfBirth: string;
  idNumber: string;
  idType: "cccd" | "cmnd" | "passport";
  address: string;
  phoneNumber: string;
  email: string;
  idFrontImage: File | null;
  idBackImage: File | null;
  selfieImage: File | null;
};

interface PersonalInfoStepProps {
  data: EKYCData;
  onUpdate: (data: Partial<EKYCData>) => void;
  onNext: () => void;
}

export default function PersonalInfoStep({ data, onUpdate, onNext }: PersonalInfoStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!data.fullName.trim()) {
      newErrors.fullName = "Họ và tên là bắt buộc";
    }

    if (!data.dateOfBirth) {
      newErrors.dateOfBirth = "Ngày sinh là bắt buộc";
    } else {
      const birthDate = new Date(data.dateOfBirth);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      if (age < 18) {
        newErrors.dateOfBirth = "Bạn phải từ 18 tuổi trở lên";
      }
    }

    if (!data.idNumber.trim()) {
      newErrors.idNumber = "Số CMND/CCCD/Hộ chiếu là bắt buộc";
    } else {
      if (data.idType === "cccd" && data.idNumber.length !== 12) {
        newErrors.idNumber = "Số CCCD phải có 12 chữ số";
      } else if (data.idType === "cmnd" && data.idNumber.length !== 9) {
        newErrors.idNumber = "Số CMND phải có 9 chữ số";
      }
    }

    if (!data.address.trim()) {
      newErrors.address = "Địa chỉ là bắt buộc";
    }

    if (!data.phoneNumber.trim()) {
      newErrors.phoneNumber = "Số điện thoại là bắt buộc";
    } else {
      const phoneRegex = /^(0[3|5|7|8|9])+([0-9]{8})$/;
      if (!phoneRegex.test(data.phoneNumber)) {
        newErrors.phoneNumber = "Số điện thoại không hợp lệ";
      }
    }

    if (!data.email.trim()) {
      newErrors.email = "Email là bắt buộc";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        newErrors.email = "Email không hợp lệ";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof EKYCData, value: string) => {
    onUpdate({ [field]: value });
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-900 mb-2">Thông tin cá nhân</h2>
        <p className="text-sm text-slate-600">Vui lòng điền đầy đủ thông tin cá nhân của bạn</p>
      </div>

      <div className="space-y-4">
        {/* Họ và tên */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Họ và tên <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={data.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            placeholder="Nhập họ và tên đầy đủ"
            className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.fullName ? "border-red-300" : "border-gray-200"
            }`}
          />
          {errors.fullName && (
            <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Ngày sinh */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Ngày sinh <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={data.dateOfBirth}
            onChange={(e) => handleChange("dateOfBirth", e.target.value)}
            max={new Date(new Date().setFullYear(new Date().getFullYear() - 18)).toISOString().split("T")[0]}
            className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.dateOfBirth ? "border-red-300" : "border-gray-200"
            }`}
          />
          {errors.dateOfBirth && (
            <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.dateOfBirth}
            </p>
          )}
        </div>

        {/* Loại giấy tờ và Số giấy tờ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Loại giấy tờ <span className="text-red-500">*</span>
            </label>
            <select
              value={data.idType}
              onChange={(e) => handleChange("idType", e.target.value as EKYCData["idType"])}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="cccd">CCCD</option>
              <option value="cmnd">CMND</option>
              <option value="passport">Hộ chiếu</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Số CMND/CCCD/Hộ chiếu <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={data.idNumber}
              onChange={(e) => handleChange("idNumber", e.target.value)}
              placeholder="Nhập số giấy tờ"
              className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.idNumber ? "border-red-300" : "border-gray-200"
              }`}
            />
            {errors.idNumber && (
              <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.idNumber}
              </p>
            )}
          </div>
        </div>

        {/* Địa chỉ */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Địa chỉ thường trú <span className="text-red-500">*</span>
          </label>
          <textarea
            value={data.address}
            onChange={(e) => handleChange("address", e.target.value)}
            placeholder="Nhập địa chỉ đầy đủ"
            rows={3}
            className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none ${
              errors.address ? "border-red-300" : "border-gray-200"
            }`}
          />
          {errors.address && (
            <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.address}
            </p>
          )}
        </div>

        {/* Số điện thoại */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Số điện thoại <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            value={data.phoneNumber}
            onChange={(e) => handleChange("phoneNumber", e.target.value)}
            placeholder="Nhập số điện thoại"
            className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.phoneNumber ? "border-red-300" : "border-gray-200"
            }`}
          />
          {errors.phoneNumber && (
            <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.phoneNumber}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={data.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="Nhập địa chỉ email"
            className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.email ? "border-red-300" : "border-gray-200"
            }`}
          />
          {errors.email && (
            <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Next Button */}
      <div className="flex justify-end pt-4 border-t border-gray-100">
        <button
          onClick={handleNext}
          className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2.5 px-6 rounded-lg transition-colors flex items-center gap-2"
        >
          <span>Tiếp theo</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
