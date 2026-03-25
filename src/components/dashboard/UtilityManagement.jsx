import React from 'react';
import { Plus, Calendar, Zap, Trash2 } from 'lucide-react';

const UtilityManagement = ({ utilities, openModal, setUtilities }) => {
    return (
        <>
            <div className="topbar-modern" style={{ marginBottom: '8px' }}><h1 className="page-title">Chỉ số Điện / Nước</h1><button className="action-btn primary" onClick={() => openModal('addUtil')}><Plus size={16} /> Ghi chỉ số mới</button></div>
            <div className="filter-bar"><Calendar size={14} /> Hôm nay</div>
            <div className="content-card-modern">
                <table className="data-table">
                    <thead><tr><th>PHÒNG</th><th>SỐ ĐIỆN (KWH)</th><th>SỐ NƯỚC (M³)</th><th>NGÀY CHỐT</th><th style={{ textAlign: 'right' }}>THAO TÁC</th></tr></thead>
                    <tbody>
                        {utilities.map(u => (
                            <tr key={u.id}>
                                <td className="font-semibold">{u.room}</td>
                                <td><div className="elec-water-wrapper"><Zap size={14} className="elec-icon" /><div className="flex-col"><span className="reading-val elec-icon">Dùng {u.elecUsage}</span><span className="reading-range">({u.elecOld} → {u.elecNew})</span></div></div></td>
                                <td><div className="elec-water-wrapper"><Zap size={14} className="water-icon" style={{ transform: 'rotate(180deg)' }} /><div className="flex-col"><span className="reading-val water-icon">Dùng {u.waterUsage}</span><span className="reading-range">({u.waterOld} → {u.waterNew})</span></div></div></td>
                                <td className="text-sm text-muted">{u.date}</td>
                                <td style={{ textAlign: 'right' }}><button className="icon-btn danger" title="Xóa" onClick={() => setUtilities(utilities.filter(i => i.id !== u.id))}><Trash2 size={16} /></button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default UtilityManagement;
