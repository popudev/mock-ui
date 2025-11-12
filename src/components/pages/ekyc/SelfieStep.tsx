"use client";

import { useState, useRef, useEffect } from "react";
import { Camera, Upload, X, ArrowRight, ArrowLeft, AlertCircle } from "lucide-react";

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

interface SelfieStepProps {
  data: EKYCData;
  onUpdate: (data: Partial<EKYCData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function SelfieStep({ data, onUpdate, onNext, onPrev }: SelfieStepProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileSelect = (file: File | null, previewUrl: string | null) => {
    onUpdate({ selfieImage: file });
    setPreview(previewUrl);
    if (error) setError(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Vui lòng chọn file ảnh");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Kích thước file không được vượt quá 5MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      handleFileSelect(file, reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const startCamera = async () => {
    try {
      setIsCapturing(true);
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch {
      setError("Không thể truy cập camera. Vui lòng kiểm tra quyền truy cập.");
      setIsCapturing(false);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCapturing(false);
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    if (!context) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0);

    canvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], "selfie.jpg", { type: "image/jpeg" });
        const previewUrl = canvas.toDataURL("image/jpeg");
        handleFileSelect(file, previewUrl);
        stopCamera();
      }
    }, "image/jpeg");
  };

  const removePhoto = () => {
    handleFileSelect(null, null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const validate = (): boolean => {
    if (!data.selfieImage) {
      setError("Vui lòng chụp hoặc upload ảnh selfie");
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (validate()) {
      // Đảm bảo dừng camera trước khi chuyển bước
      stopCamera();
      onNext();
    }
  };

  // Cleanup khi component unmount
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };
  }, [stream]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-900 mb-2">Chụp ảnh selfie</h2>
        <p className="text-sm text-slate-600">
          Vui lòng chụp ảnh selfie của bạn để xác thực danh tính. Đảm bảo khuôn mặt rõ ràng và ánh sáng đủ.
        </p>
      </div>

      <div className="space-y-4">
        {/* Camera/Preview Area */}
        <div className="border-2 border-dashed rounded-lg p-6 bg-gray-50 min-h-[400px] flex items-center justify-center">
          {preview ? (
            <div className="relative w-full max-w-md">
              <img src={preview} alt="Selfie" className="w-full h-auto rounded-lg" />
              <button
                type="button"
                onClick={removePhoto}
                className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1.5 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : isCapturing && stream ? (
            <div className="w-full max-w-md space-y-4">
              <div className="relative bg-black rounded-lg overflow-hidden">
                <video ref={videoRef} autoPlay playsInline className="w-full h-auto" />
                <canvas ref={canvasRef} className="hidden" />
              </div>
              <div className="flex gap-3 justify-center">
                <button
                  type="button"
                  onClick={capturePhoto}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2.5 px-6 rounded-lg transition-colors flex items-center gap-2"
                >
                  <Camera className="w-5 h-5" />
                  <span>Chụp ảnh</span>
                </button>
                <button
                  type="button"
                  onClick={stopCamera}
                  className="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2.5 px-6 rounded-lg transition-colors"
                >
                  Hủy
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-4">
              <div className="mx-auto w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
                <Camera className="w-10 h-10 text-blue-500" />
              </div>
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={startCamera}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2.5 px-6 rounded-lg transition-colors flex items-center gap-2 mx-auto"
                >
                  <Camera className="w-5 h-5" />
                  <span>Bật camera</span>
                </button>
                <div className="text-sm text-slate-500">hoặc</div>
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-gray-100 hover:bg-gray-200 text-slate-700 font-medium py-2.5 px-6 rounded-lg transition-colors flex items-center gap-2 mx-auto"
                  >
                    <Upload className="w-5 h-5" />
                    <span>Upload ảnh</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Hướng dẫn */}
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <div className="flex items-start gap-3">
            <Camera className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
            <div className="text-sm text-slate-700">
              <p className="font-medium mb-2">Lưu ý khi chụp selfie:</p>
              <ul className="list-disc list-inside space-y-1 text-slate-600">
                <li>Nhìn thẳng vào camera, khuôn mặt rõ ràng</li>
                <li>Đảm bảo ánh sáng đủ, không bị tối</li>
                <li>Không đeo kính râm hoặc che khuất khuôn mặt</li>
                <li>Ảnh phải giống với ảnh trên giấy tờ</li>
              </ul>
            </div>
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
