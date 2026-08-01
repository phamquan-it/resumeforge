// src/components/personal/AvatarUpload.tsx
import React from 'react';
import { Camera, User, X } from 'lucide-react';
import { Upload, Avatar, Button, Typography, message } from 'antd';
import { avatarStorage } from '../../utils/avatarStorage';

const { Text } = Typography;

interface AvatarUploadProps {
  onAvatarChange: (avatar: string) => void;
  currentAvatar?: string;
  size?: number;
}

// Kích thước tối đa sau khi giảm độ phân giải (giữ đủ nét cho PDF ~110px).
const MAX_SIZE = 256;

/** Giảm độ phân giải ảnh về mức tối thiểu (tối đa MAX_SIZE) để lưu nhẹ. */
function downscaleImage(
  file: File,
  maxSize: number
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        // Tỷ lệ co để giữ nguyên tỷ lệ khung hình.
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          // fallback: trả nguyên dataUrl nếu không lấy được context.
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        // JPEG chất lượng cao giữ nét, dung lượng nhỏ.
        resolve(canvas.toDataURL('image/jpeg', 0.9));
      };
      img.onerror = () => reject(new Error('Không đọc được ảnh'));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error('Không đọc được file'));
    reader.readAsDataURL(file);
  });
}

export const AvatarUpload: React.FC<AvatarUploadProps> = ({
  onAvatarChange,
  currentAvatar,
  size = 120,
}) => {
  const handleFile = async (file: File) => {
    const isSvg = file.type === 'image/svg+xml';
    const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
    if (!validTypes.includes(file.type)) {
      message.error('Vui lòng chọn ảnh định dạng JPEG, PNG, GIF, WEBP hoặc SVG');
      return false;
    }
    if (file.size > 5 * 1024 * 1024) {
      message.error('Kích thước ảnh không được vượt quá 5MB');
      return false;
    }

    try {
      // SVG không canvas hóa được → giữ nguyên dataUrl; ảnh bitmap thì giảm độ phân giải.
      const dataUrl = isSvg
        ? await new Promise<string>((resolve, reject) => {
            const r = new FileReader();
            r.onload = () => resolve(r.result as string);
            r.onerror = () => reject(new Error('Không đọc được file'));
            r.readAsDataURL(file);
          })
        : await downscaleImage(file, MAX_SIZE);

      onAvatarChange(dataUrl);
      // Lưu ảnh cuối cùng vào IndexedDB để khôi phục sau khi reload.
      await avatarStorage.save(dataUrl);
      message.success('✅ Đã lưu ảnh đại diện');
    } catch (error) {
      console.error('Avatar processing error:', error);
      message.error('Có lỗi xảy ra khi xử lý ảnh. Vui lòng thử lại!');
    }
    return false; // Không tự upload
  };

  const handleRemove = async () => {
    onAvatarChange('');
    await avatarStorage.remove();
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <Upload
        showUploadList={false}
        accept="image/*"
        beforeUpload={handleFile}
      >
        <div style={{ position: 'relative', display: 'inline-block', cursor: 'pointer' }}>
          <Avatar
            size={size}
            src={currentAvatar || undefined}
            icon={!currentAvatar ? <User size={40} /> : undefined}
            style={{ background: currentAvatar ? undefined : 'linear-gradient(135deg, #6c5ce7, #a29bfe)' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0,0,0,0.4)',
              borderRadius: '50%',
              color: '#fff',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 11,
            }}
          >
            <Camera size={20} />
            Đổi ảnh
          </div>
        </div>
      </Upload>

      {currentAvatar && (
        <div style={{ marginTop: 8 }}>
          <Button
            type="text"
            danger
            size="small"
            icon={<X size={16} />}
            onClick={handleRemove}
          >
            Xóa ảnh
          </Button>
        </div>
      )}

      <div style={{ marginTop: 8 }}>
        <Text type="secondary" style={{ fontSize: 12 }}>
          📸 JPEG, PNG, GIF, WEBP, SVG (tối đa 5MB)
        </Text>
      </div>
    </div>
  );
};

export default AvatarUpload;
