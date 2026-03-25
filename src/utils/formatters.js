export const formatNumber = (num) => {
    if (!num && num !== 0) return '0';
    const parsed = Number(String(num).replace(/\D/g, ''));
    return parsed.toLocaleString('vi-VN');
};

export const parseNumber = (str) => {
    return String(str).replace(/\D/g, '');
};

export const getStatusClass = (status) => {
    if (status === 'Đang ở' || status === 'Đã thu') return 'status-success';
    if (status === 'Đang sửa chữa' || status === 'Chờ thanh toán') return 'status-warning';
    if (status === 'Trống') return 'status-neutral';
    return 'status-neutral';
};
