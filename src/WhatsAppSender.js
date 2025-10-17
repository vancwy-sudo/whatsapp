import React, { useState } from "react";
import "./WhatsAppSender.css";

const WhatsAppSender = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // 验证电话号码格式
  const validatePhoneNumber = (number) => {
    // 移除非数字字符
    const cleaned = number.replace(/\D/g, "");
    // 检查长度是否合理（国际号码通常10-15位）
    return cleaned.length >= 10 && cleaned.length <= 15;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!validatePhoneNumber(phoneNumber)) {
      setError("请输入有效的电话号码");
      return;
    }

    if (!message.trim()) {
      setError("请输入消息内容");
      return;
    }

    // 清理电话号码（移除非数字字符）
    const cleanedPhone = phoneNumber.replace(/\D/g, "");

    // 编码消息内容
    const encodedMessage = encodeURIComponent(message);

    // 创建WhatsApp URL
    const whatsappUrl = `https://wa.me/${cleanedPhone}?text=${encodedMessage}`;

    // 在新窗口打开WhatsApp
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="whatsapp-sender">
      <h2>通过WhatsApp发送消息</h2>
      <form onSubmit={handleSubmit} className="whatsapp-form">
        <div className="form-group">
          <label htmlFor="phone">电话号码:</label>
          <input
            type="text"
            id="phone"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="例如: +86 138 0013 8000"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">消息内容:</label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="输入您想发送的消息..."
            rows="4"
            className="form-textarea"
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="submit-button">
          在WhatsApp中发送
        </button>
      </form>

      <div className="instructions">
        <h3>使用说明:</h3>
        <ul>
          <li>输入完整的电话号码（包含国家代码）</li>
          <li>输入您想发送的消息内容</li>
          <li>点击按钮将在WhatsApp中打开预填消息</li>
          <li>您需要手动点击发送按钮完成消息发送</li>
        </ul>
      </div>
    </div>
  );
};

export default WhatsAppSender;
