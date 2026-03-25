import React from 'react';
import { Plus, Edit3, UserMinus } from 'lucide-react';
import { formatNumber } from '../../utils/formatters';

const TenantList = ({ tenants, openModal, handleEditTenant }) => {
    return (
        <>
            <div className="topbar-modern"><h1 className="page-title">Quản lý khách thuê</h1><button className="action-btn" onClick={() => openModal('addTenant')}><Plus size={16} /> Thêm hợp đồng mới</button></div>
            <div className="content-card-modern">
                <table className="data-table">
                    <thead><tr><th>THÔNG TIN KHÁCH</th><th>PHÒNG</th><th>SỐ LƯỢNG NGƯỜI</th><th>NGÀY HẾT HẠN</th><th>TIỀN CỌC</th><th style={{ textAlign: 'right' }}>THAO TÁC</th></tr></thead>
                    <tbody>
                        {tenants.map(t => (
                            <tr key={t.id}>
                                <td><div className="flex-col"><span className="font-semibold">{t.name}</span><span className="text-xs text-muted">{t.phone} - CCCD: {t.cccd}</span></div></td>
                                <td><span className="status-badge status-success"><span className="status-dot"></span> {t.room}</span></td>
                                <td className="font-semibold text-sm">{t.peopleCount} người</td>
                                <td><div className="flex-col"><span className="font-semibold text-sm">{t.expiry || 'Không có'}</span><span className="text-xs text-muted">Từ: {t.from}</span></div></td>
                                <td className="font-semibold">{formatNumber(t.deposit)} đ</td>
                                <td style={{ textAlign: 'right' }}><div className="action-icons" style={{ justifyContent: 'flex-end' }}>
                                    <button className="chip-btn delete" onClick={() => alert('Đã trả phòng')}><UserMinus size={12} /> Trả phòng</button>
                                </div></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default TenantList;
