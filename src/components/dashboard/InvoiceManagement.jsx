import React from 'react';
import { Plus, Calendar, Trash2 } from 'lucide-react';
import { formatNumber, getStatusClass } from '../../utils/formatters';

const InvoiceManagement = ({ invoices, openModal, handleInvoiceStatusChange, setInvoices }) => {
    return (
        <>
            <div className="topbar-modern" style={{ marginBottom: '8px' }}><h1 className="page-title">Quản lý Hóa đơn</h1><button className="action-btn primary" onClick={() => openModal('addInvoice')}><Plus size={16} /> Tạo hóa đơn</button></div>
            <div className="filter-bar"><Calendar size={14} /> Hôm nay</div>
            <div className="content-card-modern">
                <table className="data-table">
                    <thead><tr><th>PHÒNG</th><th>TRẠNG THÁI</th><th>TỔNG THANH TOÁN</th><th>CHI TIẾT TÍNH TIỀN</th><th style={{ textAlign: 'right' }}>HÀNH ĐỘNG</th></tr></thead>
                    <tbody>
                        {invoices.map(inv => (
                            <tr key={inv.id}>
                                <td className="font-semibold">{inv.room}</td>
                                <td><select className={`status-badge ${getStatusClass(inv.status)}`} style={{ appearance: 'none', border: 'none', outline: 'none', cursor: 'pointer' }} value={inv.status} onChange={(e) => handleInvoiceStatusChange(inv.id, e.target.value)}><option value="Chờ thanh toán">Chờ thanh toán</option><option value="Đã thu">Đã thu</option></select></td>
                                <td className="font-semibold">{formatNumber(inv.total)} đ</td>
                                <td><div className="invoice-details"><span>Phòng & Phụ thu: {formatNumber(inv.details.room)} đ</span><span>Điện: {formatNumber(inv.details.elec)} đ</span><span>Nước: {formatNumber(inv.details.water)} đ</span><span>Dịch vụ khác: {formatNumber(inv.details.service)} đ</span></div></td>
                                <td style={{ textAlign: 'right' }}><div className="action-icons" style={{ justifyContent: 'flex-end' }}><button className="icon-btn danger" title="Xóa" onClick={() => setInvoices(invoices.filter(i => i.id !== inv.id))}><Trash2 size={16} /></button></div></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default InvoiceManagement;
