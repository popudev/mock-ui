"use client";

import { useState, useRef } from "react";
import { Upload, X, ArrowRight, ArrowLeft, Image as ImageIcon, AlertCircle } from "lucide-react";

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

interface DocumentUploadStepProps {
  data: EKYCData;
  onUpdate: (data: Partial<EKYCData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function DocumentUploadStep({ data, onUpdate, onNext, onPrev }: DocumentUploadStepProps) {
  const [previews, setPreviews] = useState<{
    front: string | null;
    back: string | null;
  }>({
    front: null,
    back: null,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const frontInputRef = useRef<HTMLInputElement>(null);
  const backInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File | null, type: "front" | "back", preview: string | null) => {
    if (type === "front") {
      onUpdate({ idFrontImage: file });
      setPreviews((prev) => ({ ...prev, front: preview }));
    } else {
      onUpdate({ idBackImage: file });
      setPreviews((prev) => ({ ...prev, back: preview }));
    }

    if (errors[type]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[type];
        return newErrors;
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: "front" | "back") => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({
        ...prev,
        [type]: "Vui lòng chọn file ảnh",
      }));
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        [type]: "Kích thước file không được vượt quá 5MB",
      }));
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      handleFileSelect(file, type, reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const removeFile = (type: "front" | "back") => {
    if (type === "front") {
      handleFileSelect(null, "front", null);
      if (frontInputRef.current) {
        frontInputRef.current.value = "";
      }
    } else {
      handleFileSelect(null, "back", null);
      if (backInputRef.current) {
        backInputRef.current.value = "";
      }
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!data.idFrontImage) {
      newErrors.front = "Vui lòng upload ảnh mặt trước";
    }

    if (!data.idBackImage) {
      newErrors.back = "Vui lòng upload ảnh mặt sau";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  const getDocumentName = () => {
    switch (data.idType) {
      case "cccd":
        return "CCCD";
      case "cmnd":
        return "CMND";
      case "passport":
        return "Hộ chiếu";
      default:
        return "Giấy tờ";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-900 mb-2">Upload {getDocumentName()}</h2>
        <p className="text-sm text-slate-600">
          Vui lòng upload ảnh mặt trước và mặt sau của {getDocumentName()}. Đảm bảo ảnh rõ nét, đầy đủ thông
          tin và không bị mờ.
        </p>
      </div>

      <div className="space-y-6">
        {/* Upload Area Front */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Ảnh mặt trước {getDocumentName()} <span className="text-red-500">*</span>
          </label>
          <div
            className={`border-2 border-dashed rounded-lg p-6 transition-colors ${
              errors.front
                ? "border-red-300 bg-red-50"
                : previews.front
                ? "border-blue-300 bg-blue-50"
                : "border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50"
            }`}
          >
            {previews.front ? (
              <div className="relative">
                <img src={previews.front} alt="Mặt trước" className="w-full h-48 object-contain rounded-lg" />
                <button
                  type="button"
                  onClick={() => removeFile("front")}
                  className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1.5 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="text-center">
                <input
                  ref={frontInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, "front")}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => frontInputRef.current?.click()}
                  className="mx-auto mb-3 w-12 h-12 rounded-full bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center transition-colors"
                >
                  <Upload className="w-5 h-5" />
                </button>
                <p className="text-sm text-slate-600 mb-1">Nhấn để chọn ảnh hoặc kéo thả vào đây</p>
                <p className="text-xs text-slate-500">JPG, PNG (tối đa 5MB)</p>
              </div>
            )}
          </div>
          {errors.front && (
            <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.front}
            </p>
          )}
        </div>

        {/* Upload Area Back */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Ảnh mặt sau {getDocumentName()} <span className="text-red-500">*</span>
          </label>
          <div
            className={`border-2 border-dashed rounded-lg p-6 transition-colors ${
              errors.back
                ? "border-red-300 bg-red-50"
                : previews.back
                ? "border-blue-300 bg-blue-50"
                : "border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50"
            }`}
          >
            {previews.back ? (
              <div className="relative">
                <img src={previews.back} alt="Mặt sau" className="w-full h-48 object-contain rounded-lg" />
                <button
                  type="button"
                  onClick={() => removeFile("back")}
                  className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1.5 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="text-center">
                <input
                  ref={backInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, "back")}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => backInputRef.current?.click()}
                  className="mx-auto mb-3 w-12 h-12 rounded-full bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center transition-colors"
                >
                  <Upload className="w-5 h-5" />
                </button>
                <p className="text-sm text-slate-600 mb-1">Nhấn để chọn ảnh hoặc kéo thả vào đây</p>
                <p className="text-xs text-slate-500">JPG, PNG (tối đa 5MB)</p>
              </div>
            )}
          </div>
          {errors.back && (
            <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.back}
            </p>
          )}
        </div>
      </div>

      {/* Hướng dẫn */}
      <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
        <div className="flex items-start gap-3">
          <ImageIcon className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
          <div className="text-sm text-slate-700">
            <p className="font-medium mb-2">Lưu ý khi chụp ảnh:</p>
            <ul className="list-disc list-inside space-y-1 text-slate-600">
              <li>Ảnh phải rõ nét, không bị mờ hoặc bóng</li>
              <li>Đảm bảo đầy đủ thông tin trên giấy tờ</li>
              <li>Không bị che khuất hoặc cắt xén</li>
              <li>Ánh sáng đủ, không quá tối hoặc quá sáng</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-4 border-t border-gray-100">
        <button
          onClick={onPrev}
          className="px-6 py-2.5 text-slate-700 hover:bg-gray-100 font-medium rounded-lg transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại</span>
        </button>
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
