"use client";

import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Send,
  User,
  Calendar,
  CreditCard,
  MapPin,
  Phone,
  Mail,
  FileText,
  Camera,
  AlertCircle,
} from "lucide-react";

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

interface ReviewStepProps {
  data: EKYCData;
  onSubmit: () => void;
  onPrev: () => void;
  isSubmitting: boolean;
}

export default function ReviewStep({ data, onSubmit, onPrev, isSubmitting }: ReviewStepProps) {
  const [previews, setPreviews] = useState<{
    front: string | null;
    back: string | null;
    selfie: string | null;
  }>({
    front: null,
    back: null,
    selfie: null,
  });
  const [agreed, setAgreed] = useState(false);

  // Load previews
  useEffect(() => {
    if (data.idFrontImage) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviews((prev) => ({ ...prev, front: reader.result as string }));
      };
      reader.readAsDataURL(data.idFrontImage);
    }
    if (data.idBackImage) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviews((prev) => ({ ...prev, back: reader.result as string }));
      };
      reader.readAsDataURL(data.idBackImage);
    }
    if (data.selfieImage) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviews((prev) => ({ ...prev, selfie: reader.result as string }));
      };
      reader.readAsDataURL(data.selfieImage);
    }
  }, [data.idFrontImage, data.idBackImage, data.selfieImage]);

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

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("vi-VN");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-900 mb-2">Xác nhận thông tin</h2>
        <p className="text-sm text-slate-600">
          Vui lòng kiểm tra lại thông tin trước khi gửi yêu cầu xác thực
        </p>
      </div>

      {/* Thông tin cá nhân */}
      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
        <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
          <User className="w-4 h-4" />
          Thông tin cá nhân
        </h3>
        <div className="space-y-0">
          <div className="flex items-start gap-3 py-2 border-b border-gray-100">
            <User className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-slate-500 mb-0.5">Họ và tên</p>
              <p className="text-sm font-medium text-slate-900">{data.fullName}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 py-2 border-b border-gray-100">
            <Calendar className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-slate-500 mb-0.5">Ngày sinh</p>
              <p className="text-sm font-medium text-slate-900">{formatDate(data.dateOfBirth)}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 py-2 border-b border-gray-100">
            <CreditCard className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-slate-500 mb-0.5">Số {getDocumentName()}</p>
              <p className="text-sm font-medium text-slate-900">{data.idNumber}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 py-2 border-b border-gray-100">
            <MapPin className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-slate-500 mb-0.5">Địa chỉ</p>
              <p className="text-sm font-medium text-slate-900">{data.address}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 py-2 border-b border-gray-100">
            <Phone className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-slate-500 mb-0.5">Số điện thoại</p>
              <p className="text-sm font-medium text-slate-900">{data.phoneNumber}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 py-2 border-b border-gray-100 last:border-0">
            <Mail className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-slate-500 mb-0.5">Email</p>
              <p className="text-sm font-medium text-slate-900">{data.email}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tài liệu đã upload */}
      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
        <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
          <FileText className="w-4 h-4" />
          Tài liệu đã upload
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {previews.front && (
            <div>
              <p className="text-xs text-slate-500 mb-2">Mặt trước</p>
              <img
                src={previews.front}
                alt="Mặt trước"
                className="w-full h-32 object-cover rounded-lg border border-gray-200"
              />
            </div>
          )}
          {previews.back && (
            <div>
              <p className="text-xs text-slate-500 mb-2">Mặt sau</p>
              <img
                src={previews.back}
                alt="Mặt sau"
                className="w-full h-32 object-cover rounded-lg border border-gray-200"
              />
            </div>
          )}
        </div>
      </div>

      {/* Ảnh selfie */}
      {previews.selfie && (
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
            <Camera className="w-4 h-4" />
            Ảnh selfie
          </h3>
          <img
            src={previews.selfie}
            alt="Selfie"
            className="w-full max-w-xs h-auto rounded-lg border border-gray-200"
          />
        </div>
      )}

      {/* Xác nhận */}
      <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-1 w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-blue-500"
          />
          <div className="text-sm text-slate-700">
            <p className="font-medium mb-1">Tôi xác nhận:</p>
            <ul className="list-disc list-inside space-y-1 text-slate-600">
              <li>Tất cả thông tin tôi cung cấp là chính xác và đúng sự thật</li>
              <li>Tôi hiểu rằng việc cung cấp thông tin sai sẽ dẫn đến hậu quả pháp lý</li>
              <li>Tôi đồng ý với các điều khoản và chính sách bảo mật của hệ thống</li>
            </ul>
          </div>
        </label>
      </div>

      {/* Error nếu chưa đồng ý */}
      {!agreed && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
          <p className="text-sm text-red-600">Vui lòng xác nhận các điều khoản trước khi gửi</p>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-4 border-t border-gray-100">
        <button
          onClick={onPrev}
          disabled={isSubmitting}
          className="px-6 py-2.5 text-slate-700 hover:bg-gray-100 font-medium rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại</span>
        </button>
        <button
          onClick={onSubmit}
          disabled={!agreed || isSubmitting}
          className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white font-medium py-2.5 px-6 rounded-lg transition-colors flex items-center gap-2 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Đang xử lý...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Gửi yêu cầu xác thực</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
