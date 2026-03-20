'use client';

import { useState, useRef, ChangeEvent, DragEvent } from 'react';
import Image from 'next/image';

export default function Home() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.classList.add('dragover');
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
  };

  const handleFile = (file: File) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      alert('不支持的文件类型。请上传 JPG、PNG 或 WEBP 格式的图片。');
      return;
    }

    const maxSize = 10 * 1024 * 1024;
    if (file.size > maxSize) {
      alert('文件大小超过 10MB 限制。请上传较小的文件。');
      return;
    }

    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      setOriginalImage(e.target?.result as string);
      processImage(file);
    };
    reader.readAsDataURL(file);
  };

  const processImage = async (file: File) => {
    setIsProcessing(true);
    setProgress(0);

    try {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      const formData = new FormData();
      formData.append('image', file);

      const response = await fetch('/api/remove-background', {
        method: 'POST',
        body: formData,
      });

      clearInterval(progressInterval);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '处理失败，请稍后重试');
      }

      const blob = await response.blob();
      const imageUrl = URL.createObjectURL(blob);
      setProcessedImage(imageUrl);
      setProgress(100);

    } catch (error) {
      console.error('Error processing image:', error);
      alert(`处理失败：${error instanceof Error ? error.message : '未知错误'}`);
      setOriginalImage(null);
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadImage = () => {
    if (!processedImage) return;

    const link = document.createElement('a');
    link.href = processedImage;
    link.download = `${fileName.replace(/\.[^/.]+$/, '')}_removed.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const resetUpload = () => {
    setOriginalImage(null);
    setProcessedImage(null);
    setProgress(0);
    setFileName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800">
      <div className="max-w-6xl mx-auto py-12 px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            🎨 图片背景移除工具
          </h1>
          <p className="text-xl text-purple-100">
            快速、轻松地移除图片背景
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Upload Section */}
          {!originalImage && !isProcessing && (
            <div
              className="p-16"
              onClick={() => fileInputRef.current?.click()}
            >
              <div
                className="border-4 border-dashed border-gray-300 rounded-xl p-16 text-center cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-all duration-300"
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <div className="mb-6">
                  <svg
                    className="w-20 h-20 mx-auto text-purple-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-gray-700 mb-2">
                  拖拽图片到这里
                </h3>
                <p className="text-gray-600 mb-2">或点击选择文件</p>
                <p className="text-sm text-gray-500">
                  支持 JPG, PNG, WEBP 格式，最大 10MB
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>
            </div>
          )}

          {/* Progress Section */}
          {isProcessing && (
            <div className="p-16 text-center">
              <div className="max-w-md mx-auto">
                <div className="w-full bg-gray-200 rounded-full h-3 mb-4 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-indigo-500 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-gray-600 text-lg">
                  {progress < 30 && '正在上传图片...'}
                  {progress >= 30 && progress < 70 && '正在处理图片...'}
                  {progress >= 70 && progress < 100 && '正在下载处理结果...'}
                  {progress === 100 && '处理完成！'}
                </p>
              </div>
            </div>
          )}

          {/* Result Section */}
          {originalImage && processedImage && !isProcessing && (
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Original Image */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="text-xl font-semibold text-gray-700 mb-4 text-center">
                    原图
                  </h4>
                  <div className="bg-white rounded-lg overflow-hidden shadow-inner min-h-[300px] flex items-center justify-center">
                    <img
                      src={originalImage}
                      alt="Original"
                      className="max-w-full h-auto"
                    />
                  </div>
                </div>

                {/* Processed Image */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="text-xl font-semibold text-gray-700 mb-4 text-center">
                    处理后
                  </h4>
                  <div className="bg-white rounded-lg overflow-hidden shadow-inner min-h-[300px] flex items-center justify-center">
                    <div className="relative w-full h-full flex items-center justify-center">
                      {/* Checkered background for transparency */}
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundImage: `
                            linear-gradient(45deg, #ccc 25%, transparent 25%),
                            linear-gradient(-45deg, #ccc 25%, transparent 25%),
                            linear-gradient(45deg, transparent 75%, #ccc 75%),
                            linear-gradient(-45deg, transparent 75%, #ccc 75%)
                          `,
                          backgroundSize: '20px 20px',
                          backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
                          backgroundColor: 'white'
                        }}
                      />
                      <img
                        src={processedImage}
                        alt="Processed"
                        className="relative z-10 max-w-full h-auto"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 justify-center">
                <button
                  onClick={resetUpload}
                  className="px-8 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition-all duration-300 hover:transform hover:-translate-y-0.5"
                >
                  重新上传
                </button>
                <button
                  onClick={downloadImage}
                  className="px-8 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-indigo-600 transition-all duration-300 hover:transform hover:-translate-y-0.5 hover:shadow-lg"
                >
                  下载处理后的图片
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-purple-100">
          <p>Powered by Remove.bg API | Built with Next.js & Tailwind CSS</p>
        </div>
      </div>
    </div>
  );
}
