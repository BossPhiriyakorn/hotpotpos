export declare const usesOAuthPosQrFlow: () => boolean;
export interface KBankCreateChargeRequest {
    orderId: number;
    amount: number;
    description?: string;
}
export interface KBankChargeResult {
    chargeId: string;
    partnerTxId: string;
    status: string;
    qrCodeData: string | null;
    qrImageUrl: string | null;
    expiresAt: Date;
    rawResponse: unknown;
}
export interface KBankInquiryResult {
    chargeId: string;
    status: string;
    paidAt: Date | null;
    kbankPaymentId: string | null;
    rawResponse: unknown;
}
/**
 * สร้าง QR / charge — เลือกชั้นโดยอัตโนมัติ:
 * - มี OAuth + Partner + MID → POST /v1/qrpayment/request
 * - ไม่ครบ และตั้ง KBANK_LEGACY_KPAY_GATEWAY / เก่ามีคีย์ → POST /v2/kpaymentgateway/...
 */
export declare const createCharge: (req: KBankCreateChargeRequest) => Promise<KBankChargeResult>;
/**
 * Inquiry — ในโฟลว์ OAuth ใช้ /v1/qrpayment/v4/inquiry และ origPartnerTxnUid = partner_tx_id จากตอนสร้าง
 */
export declare const inquireCharge: (chargeId: string, partnerTxId: string) => Promise<KBankInquiryResult>;
export declare const verifyWebhookSignature: (payload: string, signatureHeader: string) => boolean;
export declare const getKBankConfig: () => {
    env: string;
    isSandbox: boolean;
    baseUrl: string;
    /** เส้นทางเรียก API ในรันไทม์ */
    apiMode: "openapi_oauth_pos_qr_v1" | "legacy_kpay_v2";
    hasCredentials: boolean;
    openapiReady: boolean;
    legacyConfigured: boolean;
    currency: string;
    timeoutMinutes: number;
    callbackUrl: string;
    /** ธนาคารอาจสั่งให้ปิดเมื่อเข้าจริง — default sandbox เปิด */
    sandboxTestHeadersActive: boolean;
};
//# sourceMappingURL=kbankService.d.ts.map