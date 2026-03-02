"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useSettings } from "@/lib/hooks/useSettings";
import { exportAllData, deleteAllData } from "@/lib/db/export";
import { hashPasscode } from "@/lib/utils/crypto";
import type { ResponseStyle } from "@/types/settings";
import { cn } from "@/lib/utils/cn";
import { Shield, Download, Trash2, MessageCircle } from "lucide-react";

const RESPONSE_STYLES: { id: ResponseStyle; label: string; desc: string }[] = [
  { id: "gentle", label: "Dịu dàng", desc: "Ấm áp, nhiều khẳng định" },
  { id: "direct", label: "Thẳng thắn", desc: "Trực tiếp, ngắn gọn" },
  { id: "coaching", label: "Coaching", desc: "Nhiều câu hỏi gợi mở" },
];

export default function SettingsPage() {
  const { settings, loading, updateSettings, refresh } = useSettings();
  const [showPasscodeModal, setShowPasscodeModal] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState("");
  const [confirmInput, setConfirmInput] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  if (loading || !settings) {
    return (
      <div>
        <Header title="Cài đặt" />
        <div className="px-4 space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 bg-cream rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  const handleExport = async () => {
    const data = await exportAllData();
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lang-export-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSetPasscode = async () => {
    if (passcodeInput.length !== 4 || passcodeInput !== confirmInput) return;
    const hash = await hashPasscode(passcodeInput);
    await updateSettings({ passcodeHash: hash });
    setShowPasscodeModal(false);
    setPasscodeInput("");
    setConfirmInput("");
  };

  const handleRemovePasscode = async () => {
    await updateSettings({ passcodeHash: undefined });
    await refresh();
  };

  const handleDeleteAll = async () => {
    await deleteAllData();
    setDeleteConfirm(false);
    window.location.reload();
  };

  return (
    <div>
      <Header title="Cài đặt" />

      <div className="px-4 space-y-5 pb-8">
        {/* Response style */}
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <MessageCircle size={18} className="text-sage" />
            <p className="font-medium">Phong cách phản hồi</p>
          </div>
          <div className="space-y-2">
            {RESPONSE_STYLES.map((s) => (
              <button
                key={s.id}
                onClick={() => updateSettings({ responseStyle: s.id })}
                className={cn(
                  "w-full flex items-center justify-between p-3 rounded-xl transition-colors text-left",
                  settings.responseStyle === s.id
                    ? "bg-sage/10 ring-1 ring-sage/30"
                    : "bg-background hover:bg-cream"
                )}
              >
                <div>
                  <p className="text-sm font-medium">{s.label}</p>
                  <p className="text-xs text-warm-gray">{s.desc}</p>
                </div>
                {settings.responseStyle === s.id && (
                  <div className="w-2 h-2 rounded-full bg-sage" />
                )}
              </button>
            ))}
          </div>
        </Card>

        {/* Passcode */}
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <Shield size={18} className="text-sage" />
            <p className="font-medium">Khóa ứng dụng</p>
          </div>
          {settings.passcodeHash ? (
            <div className="space-y-2">
              <p className="text-sm text-warm-gray">Mã PIN đã được thiết lập</p>
              <Button variant="ghost" size="sm" onClick={handleRemovePasscode}>
                Xóa mã PIN
              </Button>
            </div>
          ) : (
            <Button variant="secondary" size="sm" onClick={() => setShowPasscodeModal(true)}>
              Thiết lập mã PIN
            </Button>
          )}
        </Card>

        {/* Export */}
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <Download size={18} className="text-sage" />
            <p className="font-medium">Dữ liệu</p>
          </div>
          <div className="space-y-2">
            <Button variant="secondary" size="sm" onClick={handleExport}>
              Xuất dữ liệu (JSON)
            </Button>
          </div>
        </Card>

        {/* Delete */}
        <Card className="border border-error/20">
          <div className="flex items-center gap-2 mb-3">
            <Trash2 size={18} className="text-error" />
            <p className="font-medium text-error">Xóa tất cả dữ liệu</p>
          </div>
          <p className="text-sm text-warm-gray mb-3">
            Hành động này không thể hoàn tác. Tất cả nhật ký và cài đặt sẽ bị xóa vĩnh viễn.
          </p>
          {deleteConfirm ? (
            <div className="flex gap-2">
              <Button variant="danger" size="sm" onClick={handleDeleteAll}>
                Xác nhận xóa
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setDeleteConfirm(false)}>
                Hủy
              </Button>
            </div>
          ) : (
            <Button variant="ghost" size="sm" onClick={() => setDeleteConfirm(true)}>
              Xóa tất cả...
            </Button>
          )}
        </Card>
      </div>

      {/* Passcode modal */}
      <Modal
        open={showPasscodeModal}
        onClose={() => {
          setShowPasscodeModal(false);
          setPasscodeInput("");
          setConfirmInput("");
        }}
        title="Thiết lập mã PIN"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Mã PIN (4 số)</label>
            <input
              type="password"
              maxLength={4}
              value={passcodeInput}
              onChange={(e) => setPasscodeInput(e.target.value.replace(/\D/g, ""))}
              className="w-full px-4 py-2.5 rounded-xl bg-background border border-warm-gray-light text-center text-xl tracking-[0.5em] focus:outline-none focus:ring-2 focus:ring-sage/30"
              placeholder="····"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Xác nhận</label>
            <input
              type="password"
              maxLength={4}
              value={confirmInput}
              onChange={(e) => setConfirmInput(e.target.value.replace(/\D/g, ""))}
              className="w-full px-4 py-2.5 rounded-xl bg-background border border-warm-gray-light text-center text-xl tracking-[0.5em] focus:outline-none focus:ring-2 focus:ring-sage/30"
              placeholder="····"
            />
          </div>
          {passcodeInput.length === 4 && confirmInput.length === 4 && passcodeInput !== confirmInput && (
            <p className="text-error text-sm">Mã PIN không khớp</p>
          )}
          <Button
            size="lg"
            onClick={handleSetPasscode}
            disabled={passcodeInput.length !== 4 || passcodeInput !== confirmInput}
          >
            Lưu mã PIN
          </Button>
        </div>
      </Modal>
    </div>
  );
}
